import '../../db/mongodb2.js'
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

const RequestedPlace = model(
    'RequestedPlace',
    requestedPlace,
    'requested-places'
)