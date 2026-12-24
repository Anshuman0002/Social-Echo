const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const fs = require("fs");
const path = require("path");

const pendingPostSchema = new Schema(
  {
    content: {
      type: String,
      trim: true,
    },
    fileUrl: {
      type: String,
      trim: true,
    },
    fileType: {
      type: String,
    },
    community: {
      type: Schema.Types.ObjectId,
      ref: "Community",
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "publishing"],
      default: "pending",
    },
    confirmationToken: {
      type: String,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

// Only the request that removed the draft may delete its attachment.
pendingPostSchema.statics.discard = async function (filter) {
  const draft = await this.findOneAndDelete({ ...filter, status: "pending" });
  if (draft?.fileUrl) {
    const filename = path.basename(draft.fileUrl);
    try {
      await fs.promises.unlink(
        path.join(__dirname, "../assets/userFiles", filename)
      );
    } catch (error) {
      if (error.code !== "ENOENT") console.error(error);
    }
  }
  return draft;
};

module.exports = mongoose.model("PendingPost", pendingPostSchema);
