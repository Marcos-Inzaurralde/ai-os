import { useAuth } from "@/_core/hooks/useAuth";
import { useNotification } from "@/contexts/NotificationContext";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Loader2, Plus, Trash2, Edit2 } from "lucide-react";

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  const { addNotification } = useNotification();
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(null);
  const [newConversationTitle, setNewConversationTitle] = useState("");
  const [newMessage, setNewMessage] = useState("");

  // Queries
  const conversationsQuery = trpc.conversations.list.useQuery();
  const selectedConvQuery = selectedConversationId
    ? trpc.conversations.getById.useQuery({ conversationId: selectedConversationId })
    : null;

  // Mutations
  const createConvMutation = trpc.conversations.create.useMutation({
    onSuccess: (data) => {
      setNewConversationTitle("");
      conversationsQuery.refetch();
      setSelectedConversationId(data.conversationId);
      addNotification({
        type: "success",
        title: "Conversación creada",
        message: "Nueva conversación iniciada exitosamente",
      });
    },
    onError: (error) => {
      addNotification({
        type: "error",
        title: "Error",
        message: error.message || "No se pudo crear la conversación",
      });
    },
  });

  const sendMessageMutation = trpc.messages.send.useMutation({
    onSuccess: () => {
      setNewMessage("");
      selectedConvQuery?.refetch();
      addNotification({
        type: "success",
        title: "Mensaje enviado",
        message: "Tu mensaje fue procesado",
      });
    },
    onError: (error) => {
      addNotification({
        type: "error",
        title: "Error al enviar",
        message: error.message || "No se pudo enviar el mensaje",
      });
    },
  });

  const deleteConvMutation = trpc.conversations.delete.useMutation({
    onSuccess: () => {
      setSelectedConversationId(null);
      conversationsQuery.refetch();
      addNotification({
        type: "success",
        title: "Conversación eliminada",
        message: "La conversación fue eliminada exitosamente",
      });
    },
    onError: (error) => {
      addNotification({
        type: "error",
        title: "Error",
        message: error.message || "No se pudo eliminar la conversación",
      });
    },
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <Loader2 className="animate-spin text-cyan-400" size={48} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <p className="text-foreground mb-4">Please log in to access AI.OS</p>
          <Button className="btn-neon-cyan">Log In</Button>
        </div>
      </div>
    );
  }

  const handleCreateConversation = async () => {
    if (newConversationTitle.trim()) {
      await createConvMutation.mutateAsync({
        title: newConversationTitle,
        systemPrompt: "You are a helpful AI assistant.",
      });
    }
  };

  const handleSendMessage = async () => {
    if (newMessage.trim() && selectedConversationId) {
      await sendMessageMutation.mutateAsync({
        conversationId: selectedConversationId,
        content: newMessage,
      });
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <div className="sidebar-os w-64 p-4">
        <div className="title-os mb-6">AI.OS</div>

        {/* New Conversation */}
        <div className="mb-6">
          <div className="flex gap-2 mb-2">
            <Input
              placeholder="New chat..."
              value={newConversationTitle}
              onChange={(e) => setNewConversationTitle(e.target.value)}
              className="input-terminal text-sm"
              onKeyPress={(e) => e.key === "Enter" && handleCreateConversation()}
            />
            <Button
              onClick={handleCreateConversation}
              disabled={createConvMutation.isPending}
              className="btn-neon-cyan p-2"
            >
              <Plus size={18} />
            </Button>
          </div>
        </div>

        {/* Conversations List */}
        <div className="space-y-2">
          {conversationsQuery.data?.map((conv) => (
            <div
              key={conv.id}
              className={`p-3 rounded cursor-pointer transition-all ${
                selectedConversationId === conv.id
                  ? "card-neon border-cyan-400"
                  : "border-2 border-cyan-500/20 hover:border-cyan-400/50"
              }`}
              onClick={() => setSelectedConversationId(conv.id)}
            >
              <div className="flex justify-between items-center">
                <span className="text-sm truncate">{conv.title}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteConvMutation.mutate({ conversationId: conv.id });
                  }}
                  className="text-pink-500 hover:text-pink-400"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Logout */}
        <div className="mt-auto pt-4 border-t border-cyan-500/20">
          <Button onClick={() => logout()} className="w-full btn-neon-magenta text-sm">
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="header-os">
          <h1 className="title-os">
            {selectedConvQuery?.data?.conversation?.title || "AI.OS"}
          </h1>
          <div className="text-sm text-muted-foreground">
            {user.name || user.email}
          </div>
        </div>

        {/* Chat Area */}
        {selectedConversationId && selectedConvQuery?.data ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {selectedConvQuery.data.messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={msg.role === "user" ? "message-user" : "message-assistant"}
                >
                  {msg.content}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-cyan-500/30 p-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="input-terminal flex-1"
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={sendMessageMutation.isPending}
                  className="btn-neon-cyan"
                >
                  {sendMessageMutation.isPending ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    "Send"
                  )}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <p className="mb-4">Select or create a conversation to start chatting</p>
              <p className="text-sm">Welcome to AI.OS - Your Cyberpunk AI Assistant</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
