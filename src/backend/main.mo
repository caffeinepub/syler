import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type Message = {
    sender : Text; // "user" or "assistant"
    content : Text;
    timestamp : Int; // Unix timestamp
  };

  type ImagePrompt = {
    prompt : Text;
    user : Principal;
  };

  type ImageResult = {
    prompt : Text;
    image : Storage.ExternalBlob;
    creator : Principal;
    timestamp : Int;
  };

  type Conversation = {
    history : List.List<Message>;
  };

  let conversations = Map.empty<Principal, Conversation>();

  public shared ({ caller }) func recordMessage(sender : Text, content : Text, _timestamp : Int) : async () {
    let convo = switch (conversations.get(caller)) {
      case (null) {
        { history = List.empty<Message>() };
      };
      case (?existing) { existing };
    };
    let message : Message = {
      sender;
      content;
      timestamp = 0;
    };
    convo.history.add(message);
    conversations.add(caller, convo);
  };

  public query ({ caller }) func getConversationHistory() : async [Message] {
    switch (conversations.get(caller)) {
      case (null) { [] };
      case (?convo) { convo.history.values().toArray() };
    };
  };

  public shared ({ caller }) func handleImagePrompt() : async () {
    Runtime.trap("Trigger image generation off-chain with safe prompt processing. No forbidden/unsafe content allowed.");
  };
};
