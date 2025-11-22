const Patient = require("../Modals/patientModals");
const Test = require("../Modals/testModal");
exports.postPatient = async (req, res) => {
  try {
    const body = req.body;
    const newUser = await Patient.create(body);
    if (newUser) {
      res.status(200).json({
        data: newUser,
        message: "Patient Added successfully",
      });
    } else {
      res.json({
        error: "Some technical glitch!",
        message: "Failed in patient posting",
      });
    }
  } catch (err) {
    res.status(404).json({
      error: err,
      status: "fail",
      message: "Technical Fault",
    });
  }
};

exports.getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const isUser = await Patient.findById(id);
    if (isUser) {
      res.status(200).json({
        data: isUser,
        message: "Patient fetched successfully",
      });
    } else {
      res.status.json({
        message: "No such patient exist",
      });
    }
  } catch (err) {
    res.status(404).json({
      error: err,
      status: "fail",
      message: "Technical Fault",
    });
  }
};

exports.getPatientByStatus = async (req, res) => {
  try {
    const { statusFind } = req.params;
    const isData = await Patient.find({ status: statusFind });
    res.status(200).json({
      message: "Fetched Successfully!",
      data: isData,
    });
  } catch (err) {
    res.status(404).json({
      error: err,
      status: "fail",
      message: "Technical Fault",
    });
  }
};

exports.updatePatient = async (req, res) => {
  try {
    const body = req.body;
    const { id } = req.params;
    const updatedPatient = await Patient.updateOne({ _id: id }, body);
    if (updatedPatient) {
      res.status(200).json({
        message: "Updated Successfully!",
        data: updatedPatient,
      });
    }
  } catch (err) {
    res.status(404).json({
      error: err,
      status: "fail",
      message: "Technical Fault",
    });
  }
};

exports.getpatientDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const isPatientData = await Patient.findById(id);
    if (isPatientData) {
      const testDetail = await Test.findById(isPatientData.test);
      res.status(200).json({
        message: "Get Data Successfully!",
        patient: isPatientData,
        test: testDetail,
      });
    } else {
      res.status.json({
        message: "No such patient exist",
      });
    }
  } catch (err) {
    res.status(404).json({
      error: err,
      status: "fail",
      message: "Technical Fault",
    });
  }
};

exports.deletePatientDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteUser = await Patient.deleteOne({ _id: id });
    if (deleteUser.deleteCount > 0) {
      res.status.json({
        message: "Patient deleted successfully!",
        deleteUser: deleteUser,
      });
    }
    res.status.json({
      message: "No such patient exist",
    });
  } catch (err) {
    res.status(404).json({
      error: err,
      status: "fail",
      message: "Technical Fault",
    });
  }
};
