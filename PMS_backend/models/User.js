const mongoose = require('mongoose');

const USER_ROLES = ['admin', 'user'];

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    role: {
      type: String,
      enum: USER_ROLES,
      default: 'user',
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

userSchema.virtual('id').get(function getId() {
  return this._id.toString();
});

module.exports = mongoose.model('User', userSchema);
module.exports.USER_ROLES = USER_ROLES;
