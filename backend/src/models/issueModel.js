const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
  {
    fullAddress: {
      type: String,
      required: true,
      trim: true
    },
    landmark: {
      type: String,
      trim: true
    },
    ward: {
      type: String,
      trim: true
    },
    city: {
      type: String,
      trim: true
    },
    state: {
      type: String,
      trim: true
    },
    pincode: {
      type: String,
      trim: true
    }
  },
  {
    _id: false
  }
);

const issueSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    address: {
      type: addressSchema,
      required: true
    },

    category: {
      type: String,
      default: "General"
    },

    status: {
      type: String,
      enum: ["Not Addressed", "Assigned", "In Progress", "Resolved"],
      default: "Not Addressed"
    },

    image: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Issue", issueSchema);
