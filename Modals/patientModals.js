const mongoose = require("mongoose");

const newSchema = mongoose.Schema(
  {
    name: {
      required: true,
      type: String,
    },
    status: {
      default: "Pending",
      type: String,
    },
    age: {
      required: true,
      type: String,
    },
    address: {
      required: true,
      type: String,
    },
    mobileNo: {
      required: true,
      type: String,
    },
    examinedBy: {
      required: true,
      type: String,
    },
    examinedDate: {
      required: true,
      type: String,
    },
    test: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    reportDate: {
      required: true,
      type: String,
    },
    // Keep the old result field for backward compatibility
    result: [
      {
        name: {
          type: String,
        },
        range: {
          type: String,
        },
        unit: {
          type: String,
        },
        result: {
          type: String,
        },
      },
    ],
    // New field for multiple test sections with descriptions
    testSections: [
      {
        testName: {
          type: String,
          default: "",
        },
        parameters: [
          {
            name: {
              type: String,
              default: "",
            },
            range: {
              type: String,
              default: "",
            },
            unit: {
              type: String,
              default: "",
            },
            result: {
              type: String,
              default: "",
            },
          },
        ],
        description: {
          type: String,
          default: "",
        },
      },
    ],
    // Optional: Single description field for backward compatibility
    description: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: true,
    },
  }
);

const repo = mongoose.model("patient", newSchema);
module.exports = repo;
