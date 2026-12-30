// Import everything from your firebase.js wrapper
import {
  auth,
  db,
  storage,
  doc,
  setDoc,
  ref,
  uploadBytes,
  getDownloadURL,
  serverTimestamp,
} from "./firebase.js";

/* ------------------------------------------------------------------ */
/*  Small utilities                                                    */
/* ------------------------------------------------------------------ */

const byId = (id) => document.getElementById(id);
const trimmedValue = (id) => byId(id)?.value?.trim() ?? "";

/* Auth is optional while login is disabled. */
function currentUser() {
  return auth?.currentUser || null;
}

function currentUserId() {
  return currentUser()?.uid || "local-user";
}

function currentEngineerName() {
  const user = currentUser();

  if (user?.displayName) return user.displayName;
  if (user?.email) return user.email.split("@")[0];

  try {
    const stored = JSON.parse(localStorage.getItem("qmsCurrentUser") || "null");
    if (stored?.username) return stored.username;
  } catch { /* ignore */ }

  return "Engineer";
}

/* ------------------------------------------------------------------ */
/*  Form field readers                                                 */
/* ------------------------------------------------------------------ */

function getEquipmentName() {
  const select = byId("equipmentName");
  if (!select) throw new Error("Equipment dropdown not found.");

  const value = select.value.trim();
  if (!value) throw new Error("Please select equipment.");
  return value;
}

function getEquipmentDetails() {
  const modelDropdown = byId("equipmentModel");
  const oemInput = byId("equipmentOEM");

  if (!modelDropdown || !oemInput) {
    throw new Error("Equipment model or OEM field is missing.");
  }

  const equipmentModel = modelDropdown.value.trim();
  const equipmentOEM = oemInput.value.trim();

  if (!equipmentModel) throw new Error("Please select an equipment model.");
  if (!equipmentOEM) throw new Error("Manufacturer / OEM is not available.");

  return { equipmentModel, equipmentOEM };
}

function getSerialNumber() {
  const serialDropdown = byId("serialDropdown");
  const newSerialInput = byId("newSerialInput");

  if (!serialDropdown) throw new Error("Serial dropdown not found.");

  const dropdownValue = serialDropdown.value.trim();

  if (dropdownValue === "__new") {
    const newSerial = newSerialInput?.value.trim();
    if (!newSerial) throw new Error("Please enter a new serial number.");
    return newSerial;
  }

  if (!dropdownValue) throw new Error("Please select a serial number.");
  return dropdownValue;
}

/* ------------------------------------------------------------------ */
/*  Photo upload                                                       */
/* ------------------------------------------------------------------ */

async function uploadPhotos(equipmentName, serial, visitId, files) {
  const fileList = Array.from(files || []);
  if (!fileList.length) return [];

  const urls = [];
  const failures = [];

  for (const [index, file] of fileList.entries()) {
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const path = `service-photos/${equipmentName}/${serial}/${visitId}/${safeName}`;
    const storageRef = ref(storage, path);

    const metadata = {
      contentType: file.type || "image/jpeg",
      customMetadata: {
        engineerId: currentUserId(),
        equipmentName,
        serial,
        visitId,
        uploadedAt: new Date().toISOString(),
      },
    };

    try {
      console.log(`Uploading ${index + 1}/${fileList.length}: ${path}`);
      await uploadBytes(storageRef, file, metadata);
      urls.push(await getDownloadURL(storageRef));
    } catch (err) {
      console.error(`Failed to upload ${file.name}:`, err);
      failures.push(file.name);
    }
  }

  if (failures.length) {
    throw new Error(
      `Visit saved, but ${failures.length} photo(s) failed to upload: ${failures.join(", ")}`
    );
  }

  return urls;
}

/* ------------------------------------------------------------------ */
/*  Firestore save                                                     */
/* ------------------------------------------------------------------ */

async function saveServiceVisit(formData) {
  const visitId = `visit-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

  const photoUrls = await uploadPhotos(
    formData.equipmentName,
    formData.serial,
    visitId,
    formData.files
  );

  const visitDoc = {
    equipmentName: formData.equipmentName,
    equipmentModel: formData.equipmentModel,
    equipmentOEM: formData.equipmentOEM,
    instrumentSerial: formData.serial,

    hospitalName: formData.hospitalName,

    diagnostics: formData.diagnostics,
    actionsTaken: formData.actionsTaken,

    engineerName: formData.engineerName || currentEngineerName(),
    engineerId: currentUserId(),

    visitDateTime: formData.visitDateTime,
    photos: photoUrls,
    createdAt: serverTimestamp(),
  };

  await setDoc(doc(db, "serviceVisits", visitId), visitDoc);
  return visitId;
}

/* ------------------------------------------------------------------ */
/*  Form reset                                                         */
/* ------------------------------------------------------------------ */

function resetFormState(form, photosPreview) {
  form.reset();

  const modelDropdown = byId("equipmentModel");
  if (modelDropdown) {
    modelDropdown.innerHTML = '<option value="">Select Equipment First</option>';
    modelDropdown.disabled = true;
  }

  const oemInput = byId("equipmentOEM");
  if (oemInput) oemInput.value = "";

  const serialDropdown = byId("serialDropdown");
  if (serialDropdown) {
    serialDropdown.innerHTML = '<option value="">Select Serial Number</option>';
  }

  const newSerialWrapper = byId("newSerialWrapper");
  if (newSerialWrapper) newSerialWrapper.style.display = "none";

  const newSerialInput = byId("newSerialInput");
  if (newSerialInput) {
    newSerialInput.value = "";
    newSerialInput.required = false;
  }

  const engineerField = byId("engineerName");
  if (engineerField) engineerField.value = currentEngineerName();

  const dateField = byId("visitDateTime");
  if (dateField) dateField.value = new Date().toLocaleString();

  if (photosPreview) photosPreview.innerHTML = "";
}

/* ------------------------------------------------------------------ */
/*  Public initializer                                                 */
/* ------------------------------------------------------------------ */

export function initServiceForm() {
  const form = byId("serviceVisitForm");
  if (!form) {
    console.warn("Service Visit Form not found.");
    return;
  }

  const photosInput = byId("photosInput");
  const photosPreview = byId("photosPreview");

  let previewUrls = [];

  if (photosInput && photosPreview) {
    photosInput.addEventListener("change", (e) => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
      previewUrls = [];
      photosPreview.innerHTML = "";

      Array.from(e.target.files).forEach((file) => {
        const objectUrl = URL.createObjectURL(file);
        previewUrls.push(objectUrl);

        const img = document.createElement("img");
        img.src = objectUrl;
        img.className = "photo-gallery img";
        photosPreview.appendChild(img);
      });
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;

    try {
      const equipmentName = getEquipmentName();
      const { equipmentModel, equipmentOEM } = getEquipmentDetails();
      const serial = getSerialNumber();

      const hospitalName = trimmedValue("hospitalName");
      const visitDateTime = trimmedValue("visitDateTime");

      if (!hospitalName) throw new Error("Please enter the hospital name.");

      const diagnostics = trimmedValue("diagnostics");
      const actionsTaken = trimmedValue("actionsTaken");

      if (!actionsTaken) throw new Error("Actions taken is required.");

      const engineerName = trimmedValue("engineerName") || currentEngineerName();
      const files = byId("photosInput")?.files ?? [];

      const formData = {
        equipmentName,
        equipmentModel,
        equipmentOEM,
        hospitalName,
        serial,
        diagnostics,
        actionsTaken,
        engineerName,
        visitDateTime,
        files,
      };

      console.log("Saving service visit:", formData);

      const visitId = await saveServiceVisit(formData);

      alert(`✅ Service visit ${visitId.slice(-8)} saved successfully!`);

      resetFormState(form, photosPreview);

      previewUrls.forEach((url) => URL.revokeObjectURL(url));
      previewUrls = [];
    } catch (err) {
      console.error("Error saving visit:", err);
      alert(`❌ Error: ${err.message}`);
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });

  console.log("✅ Service form handlers attached.");
}
