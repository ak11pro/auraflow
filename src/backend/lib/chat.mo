import Types "../types/chat";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type ChatMessage = Types.ChatMessage;

  public func addMessage(
    messages : List.List<ChatMessage>,
    nextId : Nat,
    userId : Common.UserId,
    input : Types.SendMessageInput,
  ) : ChatMessage {
    let msg : ChatMessage = {
      id = nextId;
      userId;
      role = input.role;
      content = input.content;
      timestamp = Time.now();
    };
    messages.add(msg);
    msg;
  };

  public func getUserHistory(
    messages : List.List<ChatMessage>,
    userId : Common.UserId,
    limit : ?Nat,
  ) : [ChatMessage] {
    let userMsgs = messages.filter(func(m) { m.userId == userId });
    let sorted = userMsgs.sort(func(a, b) {
      if (a.timestamp > b.timestamp) #less
      else if (a.timestamp < b.timestamp) #greater
      else #equal
    });
    let arr = sorted.toArray();
    switch (limit) {
      case (?n) {
        if (arr.size() <= n) arr
        else arr.sliceToArray(0, n)
      };
      case null arr;
    };
  };

  public func clearUserHistory(
    messages : List.List<ChatMessage>,
    userId : Common.UserId,
  ) {
    // retain only messages not belonging to this user
    let kept = messages.filter(func(m) { m.userId != userId });
    messages.clear();
    messages.append(kept);
  };
};
