import Types "../types/content";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type DailyContent = Types.DailyContent;

  public func addContent(
    items : List.List<DailyContent>,
    nextId : Nat,
    contentType : Types.ContentType,
    text : Text,
    author : ?Text,
  ) : DailyContent {
    let item : DailyContent = {
      id = nextId;
      contentType;
      text;
      author;
      createdAt = Time.now();
    };
    items.add(item);
    item;
  };

  public func getByType(
    items : List.List<DailyContent>,
    contentType : Types.ContentType,
  ) : [DailyContent] {
    items.filter(func(i) { i.contentType == contentType }).toArray();
  };

  public func getDailyQuote(items : List.List<DailyContent>) : ?DailyContent {
    let quotes = items.filter(func(i) { i.contentType == #quote });
    let arr = quotes.toArray();
    if (arr.size() == 0) return null;
    // Rotate by current day (nanoseconds / day_ns mod count)
    let dayNs : Int = 86_400_000_000_000;
    let dayIndex = (Time.now() / dayNs).toNat() % arr.size();
    ?arr[dayIndex];
  };
};
