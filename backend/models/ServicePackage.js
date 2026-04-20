const mongoose = require('mongoose');

const servicePackageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    duration: { type: String, required: true, trim: true },
    type: { type: String, enum: ['normal', 'promotion'], required: true },
    discount: { type: Number, default: 0, min: 0, max: 100 },
    tag: { type: String, trim: true },
    finalPrice: { type: Number },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdByRole: {
      type: String,
      enum: ['admin', 'service_provider', 'delivery_management', 'insurance']
    }
  },
  { timestamps: true }
);

servicePackageSchema.pre('validate', function(next) {
  if (this.type === 'promotion') {
    if (this.discount === undefined || this.discount === null || Number(this.discount) <= 0) {
      this.invalidate('discount', 'Discount required for promotion');
    }
    if (!this.tag) {
      this.invalidate('tag', 'Tag required for promotion');
    }
  }
  next();
});

servicePackageSchema.pre('save', function(next) {
  if (this.type === 'promotion') {
    this.finalPrice = this.price - (this.price * this.discount) / 100;
  } else {
    this.finalPrice = this.price;
  }
  next();
});

module.exports = mongoose.model('ServicePackage', servicePackageSchema);
