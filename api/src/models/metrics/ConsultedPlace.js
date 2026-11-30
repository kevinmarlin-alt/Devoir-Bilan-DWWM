import '../../db/mongodb.js'
import mongoose from "mongoose";

const { Schema, model } = mongoose;

const consultedPlace = new Schema(
    {
        placeId: Number,
        savedAt: String
    },
    {
        timestamps: {
            updatedAt: false
        }
    }
)

export const ConsultedPlace = model(
    'ConsultedPlace',
    consultedPlace,
    'consulted-places'
)