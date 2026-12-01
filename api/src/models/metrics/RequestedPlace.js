import '../../db/mongodb.js'
import mongoose from "mongoose";

const { Schema, model } = mongoose;

const requestedPlace = new Schema(
    {
        placeId: Number
    },
    {
        timestamps: true
    }
)

export const RequestedPlace = model(
    'RequestedPlace',
    requestedPlace,
    'requested-places'
)