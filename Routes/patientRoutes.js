const express = require("express");
const router = express.Router();
const patientControllers = require("../Controllers/patient");

router.post("/post", patientControllers.postPatient);
router.get("/get/:id", patientControllers.getPatientById);
router.get("/getstatus/:statusFind", patientControllers.getPatientByStatus);
router.put("/:id", patientControllers.updatePatient);
router.get("/:id/testDetails", patientControllers.getpatientDetails);
router.delete("/:id", patientControllers.deletePatientDetails);
module.exports = router;
