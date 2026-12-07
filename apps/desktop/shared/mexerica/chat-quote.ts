// free signals: https://194-242-56-10.sslip.io/m/gh
/** What a channel post sends as `replyTo`: either a post id or a selected excerpt. */
export type ChannelReplyPayload = string | { messageId: string; text?: string }
