import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    passenger: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    source: {
      latitude: {
        type: Number,
      },
      longitude: {
        type: Number,
      },
    },

    destination: {
      latitude: {
        type: Number,
      },
      longitude: {
        type: Number,
      },
    },

    distance: {
      type: Number,
    },
    fare: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    feedback: {
      type: String,
    },
    rating: {
      type: Number,
    },
  },
  {
    timestamps: true,
  },
);

const BookingModel = mongoose.model("Booking", bookingSchema);

export default BookingModel;
