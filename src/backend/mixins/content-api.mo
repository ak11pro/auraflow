import Types "../types/content";
import ContentLib "../lib/content";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  contentItems : List.List<ContentLib.DailyContent>,
  nextContentId : { var value : Nat },
) {

  // Seed starter quotes on first use — called from main.mo actor initializer
  func seedContent() {
    if (contentItems.size() > 0) return; // already seeded
    let quotes : [(Text, ?Text)] = [
      ("The journey of a thousand miles begins with a single step.", ?"Lao Tzu"),
      ("You are stronger than you think.", null),
      ("Small daily improvements lead to staggering long-term results.", null),
      ("Take care of your body. It's the only place you have to live.", ?"Jim Rohn"),
      ("Your health is an investment, not an expense.", null),
      ("Wellness is the complete integration of body, mind, and spirit.", null),
      ("Every day is a fresh start.", null),
      ("Believe you can and you're halfway there.", ?"Theodore Roosevelt"),
      ("Push yourself, because no one else is going to do it for you.", null),
      ("Great things never come from comfort zones.", null),
    ];
    for ((text, author) in quotes.vals()) {
      let id = nextContentId.value;
      nextContentId.value += 1;
      ignore ContentLib.addContent(contentItems, id, #quote, text, author);
    };
  };

  // Get today's daily quote
  public query func getDailyQuote() : async ?Types.DailyContent {
    ContentLib.getDailyQuote(contentItems);
  };

  // Get all motivational speeches / stories
  public query func getMotivationalContent(contentType : Types.ContentType) : async [Types.DailyContent] {
    ContentLib.getByType(contentItems, contentType);
  };

  // (Admin) Add content — any logged-in user can add (admin-only guard can be layered on top later)
  public shared ({ caller }) func addContent(contentType : Types.ContentType, text : Text, author : ?Text) : async Types.DailyContent {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    let id = nextContentId.value;
    nextContentId.value += 1;
    ContentLib.addContent(contentItems, id, contentType, text, author);
  };
};
