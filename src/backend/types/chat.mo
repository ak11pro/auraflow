import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type MessageRole = {
    #user;
    #assistant;
  };

  public type ChatMessage = {
    id : Nat;
    userId : UserId;
    role : MessageRole;
    content : Text;
    timestamp : Timestamp;
  };

  public type SendMessageInput = {
    role : MessageRole;
    content : Text;
  };
};
