import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    content: string;
    sender: string;
    timestamp: bigint;
}
export interface backendInterface {
    getConversationHistory(): Promise<Array<Message>>;
    handleImagePrompt(): Promise<void>;
    recordMessage(sender: string, content: string, _timestamp: bigint): Promise<void>;
}
