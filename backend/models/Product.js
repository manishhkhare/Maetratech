import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name required"],
            trim: true,
            minlength: 2,
            maxlength: 100,
        },

        price: {
            type: Number,
            required: [true, "Price required"],
            min: [0, "Price cannot be negative"],
        },

        image: {
            type: String,
            default: "/images/default.png", // ✅ fallback image
        },
    },
    {
        timestamps: true,
    }
);


// ✅ frontend friendly id
productSchema.virtual("id").get(function () {
    return this._id.toHexString();
});

// include virtuals
productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });


// ✅ prevent duplicate product name (optional)
productSchema.index({ name: 1 }, { unique: true });

export default mongoose.model("Product", productSchema);