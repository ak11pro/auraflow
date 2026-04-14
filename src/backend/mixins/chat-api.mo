import Types "../types/chat";
import ChatLib "../lib/chat";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  chatMessages : List.List<ChatLib.ChatMessage>,
  nextChatId : { var value : Nat },
) {

  // Store a chat message (user or assistant role)
  public shared ({ caller }) func sendChatMessage(input : Types.SendMessageInput) : async Types.ChatMessage {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    let id = nextChatId.value;
    nextChatId.value += 1;
    ChatLib.addMessage(chatMessages, id, caller, input);
  };

  // Retrieve recent chat history for the caller
  public shared query ({ caller }) func getChatHistory(limit : ?Nat) : async [Types.ChatMessage] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    ChatLib.getUserHistory(chatMessages, caller, limit);
  };

  // Clear all chat history for the caller
  public shared ({ caller }) func clearChatHistory() : async () {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    ChatLib.clearUserHistory(chatMessages, caller);
  };
};
