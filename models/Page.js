import mongoose from 'mongoose';

const pageSchema = new mongoose.Schema({
    pageId: String,
    pageName: String,
    accessToken: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    businessType: String,
    description: String,
    deliveryAreas: [String],
    workingHours: String,
    city: String,
    phone: String,
    products: [
        {
            name: String,
            price: Number,
            stock: Number,
            variants: [String]
        }
    ]

}, { timestamps: true });

export default mongoose.model('Page', pageSchema);
