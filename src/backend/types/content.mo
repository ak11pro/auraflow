import Common "common";

module {
  public type Timestamp = Common.Timestamp;

  public type ContentType = {
    #quote;
    #motivational;
    #story;
  };

  public type DailyContent = {
    id : Nat;
    contentType : ContentType;
    text : Text;
    author : ?Text;
    createdAt : Timestamp;
  };
};
