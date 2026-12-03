# Privacy Policy for GEP Lite

**Effective Date:** November 25, 2026  
**Last Updated:** November 25, 2026  
**Application:** GEP Lite (`my.significs.gepnext.lite`)  
**Developer / Data Processor:** [Company / Legal Entity Name, e.g., Significs Sdn. Bhd.] ("we", "our", or "us")

> **Note before publishing:** Replace all bracketed placeholders (`[...]`) with your organization's official legal entity name, contact email, support website, and governing jurisdiction before hosting this document for Google Play Console.

---

## 1. Overview

**GEP Lite** is an enterprise security patrol and checkpoint management application designed for authorized organizations ("Customers") and their assigned personnel ("Users", "Patrollers", or "Administrators").

This Privacy Policy explains what information **GEP Lite** collects, processes, stores, and shares when used on Android devices, and how Users and Customer organizations can manage their data.

Because **GEP Lite** is an enterprise client application, your employer or client organization acts as the **Data Controller** for operational patrol, employee, and authentication records synced to their configured GuardExpertPro Content Management System ("CMS") server, while [Company / Legal Entity Name] provides the mobile application and diagnostic services.

---

## 2. Information We Collect and Process

### 2.1 Organization Provisioning & Device Identifiers
When an administrator provisions the app to connect to an organization's CMS server, **GEP Lite** collects and stores:
- **Organization Server URL**, **Application ID**, **Caller ID**, and activation PIN/OTP tokens.
- **Android Device Identifier (`ANDROID_ID`)**, formatted with the `-LITE` suffix, used to uniquely identify and authenticate the provisioned device with the organization's CMS backend and to tag crash diagnostics.

### 2.2 User Account & Personnel Information
To authenticate Users and manage patrol assignments, the app processes personnel records synced from or entered into the organization's CMS:
- Full name, Staff/Employee ID, email address, phone number (if configured by the organization), user role/realm, and profile picture (if uploaded in the CMS).
- Access card / NFC badge IDs (`cardId`).
- Login credentials (such as username/password when password authentication is enabled) and session access tokens.

### 2.3 Camera, QR Scanning & Facial Verification Data (Biometric Templates)
**GEP Lite** uses the device camera (`CAMERA` permission) solely for active, user-initiated operations:
- **QR Checkpoint Scanning:** Scanning QR codes at patrol checkpoints to verify checkpoint visits.
- **Facial Verification ("Face ID"):** Verifying a User's identity or enrolling a User's face profile.
    - Camera frames are analyzed **on-device** using Google ML Kit Face Detection and TensorFlow Lite (FaceNet) models.
    - Raw camera video frames are **not** continuously recorded or streamed.
    - When a face profile is enrolled or updated, the app extracts a mathematical facial embedding vector (an array of floating-point numbers representing facial features) and synchronizes that vector with the organization's CMS server so authorized devices within the same organization can perform identity verification.

### 2.4 NFC & Patrol Activity Logs
When Users perform patrol tours:
- **NFC Tag Data:** Reading NFC checkpoint tags (`serialNumber`) and employee NFC access cards (`cardId`).
- **Patrol & Session Logs:** Login/logout timestamps, assigned patrol routes/zones/tours, checkpoint scan timestamps, and completion statuses, synchronized in the foreground/background with the organization's configured CMS server.

### 2.5 Crash Logs & Diagnostics (Firebase Crashlytics)
In release builds, **GEP Lite** uses **Google Firebase Crashlytics** to detect and resolve application crashes and stability issues. Crashlytics automatically collects:
- Crash stack traces, device state at the time of failure, Android OS version, and hardware model.
- Diagnostic custom keys (`app_id` and `site_id` / configured CMS URL) to help support teams identify which provisioned deployment experienced a crash.

### 2.6 User-Initiated Support Database Backup (Nextcloud)
If an authorized User or Administrator manually triggers a database snapshot upload from the Touring Log screen for technical support, **GEP Lite** uploads a snapshot of the local SQLite database (which contains the device's cached operational records, personnel profiles synced from the CMS, and patrol logs) over HTTPS to our support storage server (`nextcloud.innates.my`). This upload never runs automatically without explicit user action.

### 2.7 Data **Not** Collected by GEP Lite
Unlike full-featured enterprise editions, **GEP Lite** does **not** request or collect:
- **Device Location (GPS / Coarse / Fine / Background Location):** All location permissions and background location/geofencing services are removed from **GEP Lite**.
- **Contacts, Phone Calls, Call Logs, or SMS:** Permissions for contacts and phone calls are removed from **GEP Lite**.
- **Bluetooth Scanning / Nearby Devices:** Bluetooth permissions are removed from **GEP Lite**.

---

## 3. Android App Permissions Used

**GEP Lite** requests only the permissions required for its core features:

| Permission | Purpose |
| :--- | :--- |
| `CAMERA` | Scanning QR checkpoints and performing on-device facial verification/enrollment. |
| `NFC` | Reading NFC checkpoint tags and employee access cards. |
| `INTERNET` & `ACCESS_NETWORK_STATE` | Authenticating with the organization's CMS server, syncing patrol logs, downloading on-device ML models, reporting crashes, and performing manual support backups. |
| `FOREGROUND_SERVICE` & `FOREGROUND_SERVICE_DATA_SYNC` | Running the synchronization service reliably while syncing patrol data with the organization's CMS. |
| `POST_NOTIFICATIONS` | Displaying sync service status notifications on Android 13 and above. |
| `RECEIVE_BOOT_COMPLETED` & `WAKE_LOCK` | Maintaining scheduled background synchronization tasks reliably. |

---

## 4. How We Use Information

We and your organization use the processed information strictly to:
1. Provision, authenticate, and authorize the device against the organization's CMS server.
2. Verify User identity (via password, NFC access card, or Face ID) before starting or recording patrol duties.
3. Record and synchronize checkpoint inspections (NFC and QR) and patrol tour logs.
4. Download required on-device machine learning model files for facial verification.
5. Diagnose application crashes, fix bugs, and assist with administrator-initiated support investigations.

We do **not** sell personal data, display third-party advertisements, or use your data for marketing or cross-app tracking.

---

## 5. Data Sharing & Third-Party Service Providers

Information processed by **GEP Lite** is shared only as necessary to operate the service:

1. **Your Organization's CMS Backend:** All patrol logs, device registration details, personnel records, and facial feature vectors are transmitted directly to the CMS server URL configured by your organization's administrator.
2. **Google Firebase Crashlytics:** Receives crash diagnostics, device metadata, and diagnostic identifiers (`app_id`, `site_id`) in accordance with [Google's Privacy Policy](https://policies.google.com/privacy) and [Firebase Privacy and Security](https://firebase.google.com/support/privacy).
3. **Support & Model Hosting Infrastructure (`nextcloud.innates.my`):** Used to serve TensorFlow Lite FaceNet model files to the app and, only when manually triggered by an authorized user, to receive diagnostic SQLite database backups.

---

## 6. Data Storage, Security & Backup Controls

- **Encrypted Transit:** Cleartext HTTP traffic is disabled in **GEP Lite** (`cleartextTrafficPermitted="false"`). Network communications with the CMS server, Nextcloud, and Firebase use HTTPS/TLS encryption.
- **No Cloud Auto-Backup:** Android Auto Backup (`android:allowBackup="false"`) and device-to-device data extraction are disabled for **GEP Lite** so sensitive local operational databases and tokens are not automatically copied to personal Google Drive backups or transferred to other devices.
- **On-Device Storage:** Operational data cached offline is stored inside the application's private internal storage sandbox, which is inaccessible to other apps on standard non-rooted Android devices.

---

## 7. Data Retention & Deletion

- **CMS Operational & Biometric Data:** Retained in accordance with your employer or organization's internal data retention policies. To request access, correction, or deletion of your employee profile, patrol logs, or enrolled facial feature vectors, please contact your organization's system administrator (the Data Controller), or contact us so we can route your request to your organization.
- **Local App Data:** Uninstalling **GEP Lite** or using the in-app device reset/wipe feature removes locally cached databases and credentials from the device.
- **Crashlytics Data:** Crash reports stored in Firebase Crashlytics are retained according to Google Firebase's standard crash-reporting retention window (typically 90 days).
- **Support Database Backups:** Diagnostic SQLite backups manually uploaded for troubleshooting are retained only as long as needed to resolve the reported support issue and are deleted periodically thereafter.

---

## 8. Children's Privacy

**GEP Lite** is an enterprise workforce application intended strictly for authorized adult employees and administrators. It is not directed at, and does not knowingly collect personal information from, children under the age of 13 (or the applicable age of digital consent in your jurisdiction, such as under 18 under [Malaysia's Personal Data Protection Act 2010 (PDPA) / local law]).

---

## 9. Your Privacy Rights

Depending on your jurisdiction (such as under the [Personal Data Protection Act 2010 (PDPA) in Malaysia / GDPR / applicable local privacy laws]), you may have the right to:
- Request access to the personal data held about you.
- Request correction of inaccurate or incomplete personal data.
- Request deletion of your personal data or withdrawal of consent for optional biometric (Face ID) enrollment (where alternative login methods such as password or NFC card are configured by your organization).

Because operational records are managed by your organization's CMS, please direct account or patrol-record requests to your organization's administrator first, or contact us using the details below.

---

## 10. Changes to This Privacy Policy

We may update this Privacy Policy from time to time to reflect changes in **GEP Lite**, legal requirements, or operational practices. Any updates will be posted on this page with an updated "Last Updated" date.

---

## 11. Contact Us

If you have any questions, concerns, or requests regarding this Privacy Policy or **GEP Lite**'s data practices, please contact:

- **Company Name:** [Company / Legal Entity Name]
- **Privacy / Support Email:** [privacy@yourcompany.com]
- **Website:** [https://yourcompany.com]
- **Address:** [Company Registered Business Address]