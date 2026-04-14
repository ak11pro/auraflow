module {
  public type UserId = Principal;
  public type Timestamp = Int; // nanoseconds from Time.now()

  // Date represented as ISO-8601 text "YYYY-MM-DD"
  public type DateText = Text;
};
