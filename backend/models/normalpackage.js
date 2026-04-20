import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Package name required"],
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    price: {
      type: Number,
      required: [true, "Price required"],
      min: [0, "Price must be positive"]
    },

    duration: {
      type: String,
      required: [true, "Duration required"],
      trim: true
    },

    type: {
      type: String,
      enum: ["normal", "promotion"],
      default: "normal"
    }
}

);


//VALIDATION 

packageSchema.pre("validate", async function () {
  if (this.type === "promotion") {
    if (!this.description || !this.description.trim()) {
      this.invalidate("description", "Description required for promotion");
    }
    if (!this.discount) {
      this.invalidate("discount", "Discount required for promotion");
    }
    if (!this.tag) {
      this.invalidate("tag", "Tag required for promotion");
    }
  }
});

export default mongoose.model("normalPackage", packageSchema);
