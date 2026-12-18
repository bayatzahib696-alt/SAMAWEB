import { createContext, useContext, useEffect, useMemo, useState } from "react";
const LANGUAGE_KEY = "darman_language";
const dictionary = {
    en: {
        language: "Language",
        english: "English",
        dari: "Dari",
        pashto: "Pashto",
        signIn: "Sign in",
        signOut: "Sign out",
        goHome: "Go home",
        loading: "Loading account...",
        pleaseLogin: "Please login first",
        noSession: "Your login session was not found.",
        wrongAccount: "Wrong account type",
        wrongAccountText: "This page is for a different account type.",
        dashboard: "Dashboard",
        appointments: "Appointments",
        doctors: "Doctors",
        patients: "Patients",
        profile: "Profile",
        reviews: "Reviews",
        posts: "Posts",
        careCoordination: "Care Coordination",
        payments: "Payments",
        users: "Users",
        email: "Email",
        password: "Password",
        fullName: "Full name",
        phoneNumber: "Phone number",
        confirmPassword: "Confirm password",
        createAccount: "Create account",
        login: "Login",
        signup: "Sign up",
        signingIn: "Signing in...",
        creatingAccount: "Creating account...",
        enterEmailPassword: "Please enter your email and password.",
        passwordsNotMatch: "Passwords do not match.",
        passwordLength: "Password must be at least 6 characters.",
        specialty: "Specialty",
        licenseNumber: "Medical license number",
        yearsExperience: "Years of experience",
        consultationFee: "Consultation fee",
        homePlatform: "Afghanistan Telehealth Platform",
        navFeatures: "Features",
        navDoctors: "Doctors",
        navHow: "How it works",
        homeBadge: "Trusted digital healthcare access",
        homeTitle: "Find doctors, book appointments, and manage care with DARMAN.",
        homeSubtitle: "DARMAN connects patients, doctors, and admins in one secure healthcare platform. Patients can search doctors, book visits, track medications, send lab requests, and manage health information from one place.",
        searchPlaceholder: "Search doctor, specialty, or city",
        search: "Search",
        access: "Access",
        userPortals: "User portals",
        healthRecords: "Health records",
        samaCare: "DARMAN Care",
        online: "Online",
        verifiedDoctors: "Book with verified doctors",
        chooseDoctor: "Choose by specialty, city, fee, and experience.",
        nextAppointment: "Next appointment",
        generalConsultation: "General consultation",
        todayTime: "Today Â· 4:30 PM",
        confirm: "Confirm",
        medication: "Medication",
        labRequest: "Lab request",
        allergies: "Allergies",
        platformFeatures: "Platform features",
        everythingModernCare: "Everything needed for modern care",
        builtFor: "Built for patient booking, doctor management, and admin control.",
        doctorSearch: "Doctor search",
        doctorSearchText: "Search by specialty, city, gender, fee, experience, and availability.",
        appointmentBooking: "Appointment booking",
        appointmentBookingText: "Patients can request appointments and doctors can accept or reject.",
        careCoordinationText: "Admin and care team can manage patient requests and follow-up tasks.",
        patientHealthProfile: "Patient health profile",
        patientHealthProfileText: "Store allergies, medication notes, treatment plans, and visit history.",
        doctorReviews: "Doctor reviews",
        doctorReviewsText: "Patients can rate doctors and help others choose the right provider.",
        labCommunication: "Lab communication",
        labCommunicationText: "Create lab requests and track test status from patient to provider.",
        findCare: "Find care",
        popularSpecialties: "Popular specialties",
        bookAppointment: "Book appointment",
        simpleProcess: "Simple process",
        howSamaWorks: "How DARMAN works",
        createAccountStep: "Create account",
        createAccountStepText: "Patient, doctor, or admin logs into the correct portal.",
        searchRequestStep: "Search and request",
        searchRequestStepText: "Patient finds a doctor and submits appointment details.",
        doctorResponseStep: "Doctor response",
        doctorResponseStepText: "Doctor accepts, rejects, or manages the appointment request.",
        followUpStep: "Care follow-up",
        followUpStepText: "Patient records, allergies, medications, and lab requests stay organized.",
        footerText: "Professional telehealth platform for Afghanistan.",
        getStarted: "Get started",
    },
    fa: {
        language: "Ø²Ø¨Ø§Ù†",
        english: "Ø§Ù†Ú¯Ù„ÛŒØ³ÛŒ",
        dari: "Ø¯Ø±ÛŒ",
        pashto: "Ù¾ÚšØªÙˆ",
        signIn: "ÙˆØ±ÙˆØ¯",
        signOut: "Ø®Ø±ÙˆØ¬",
        goHome: "ØµÙØ­Ù‡ Ø§ØµÙ„ÛŒ",
        loading: "Ø¯Ø± Ø­Ø§Ù„ Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ Ø­Ø³Ø§Ø¨...",
        pleaseLogin: "Ù„Ø·ÙØ§Ù‹ Ø§ÙˆÙ„ ÙˆØ§Ø±Ø¯ Ø´ÙˆÛŒØ¯",
        noSession: "Ù†Ø´Ø³Øª ÙˆØ±ÙˆØ¯ Ø´Ù…Ø§ Ù¾ÛŒØ¯Ø§ Ù†Ø´Ø¯.",
        wrongAccount: "Ù†ÙˆØ¹ Ø­Ø³Ø§Ø¨ Ø§Ø´ØªØ¨Ø§Ù‡ Ø§Ø³Øª",
        wrongAccountText: "Ø§ÛŒÙ† ØµÙØ­Ù‡ Ø¨Ø±Ø§ÛŒ Ù†ÙˆØ¹ Ø­Ø³Ø§Ø¨ Ø¯ÛŒÚ¯Ø± Ø§Ø³Øª.",
        dashboard: "Ø¯Ø§Ø´Ø¨ÙˆØ±Ø¯",
        appointments: "Ù†ÙˆØ¨Øªâ€ŒÙ‡Ø§",
        doctors: "Ø¯Ø§Ú©ØªØ±Ø§Ù†",
        patients: "Ù…Ø±ÛŒØ¶Ø§Ù†",
        profile: "Ù¾Ø±ÙˆÙØ§ÛŒÙ„",
        reviews: "Ù†Ø¸Ø±ÛŒØ§Øª",
        posts: "Ù¾Ø³Øªâ€ŒÙ‡Ø§",
        careCoordination: "Ù‡Ù…Ø§Ù‡Ù†Ú¯ÛŒ Ù…Ø±Ø§Ù‚Ø¨Øª",
        payments: "Ù¾Ø±Ø¯Ø§Ø®Øªâ€ŒÙ‡Ø§",
        users: "Ú©Ø§Ø±Ø¨Ø±Ø§Ù†",
        email: "Ø§ÛŒÙ…ÛŒÙ„",
        password: "Ø±Ù…Ø² Ø¹Ø¨ÙˆØ±",
        fullName: "Ù†Ø§Ù… Ú©Ø§Ù…Ù„",
        phoneNumber: "Ø´Ù…Ø§Ø±Ù‡ ØªÙ…Ø§Ø³",
        confirmPassword: "ØªØ§ÛŒÛŒØ¯ Ø±Ù…Ø² Ø¹Ø¨ÙˆØ±",
        createAccount: "Ø³Ø§Ø®Øª Ø­Ø³Ø§Ø¨",
        login: "ÙˆØ±ÙˆØ¯",
        signup: "Ø«Ø¨Øª Ù†Ø§Ù…",
        signingIn: "Ø¯Ø± Ø­Ø§Ù„ ÙˆØ±ÙˆØ¯...",
        creatingAccount: "Ø¯Ø± Ø­Ø§Ù„ Ø³Ø§Ø®Øª Ø­Ø³Ø§Ø¨...",
        enterEmailPassword: "Ù„Ø·ÙØ§Ù‹ Ø§ÛŒÙ…ÛŒÙ„ Ùˆ Ø±Ù…Ø² Ø¹Ø¨ÙˆØ± Ø±Ø§ ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯.",
        passwordsNotMatch: "Ø±Ù…Ø²Ù‡Ø§ Ø¨Ø§ Ù‡Ù… Ù…Ø·Ø§Ø¨Ù‚Øª Ù†Ø¯Ø§Ø±Ù†Ø¯.",
        passwordLength: "Ø±Ù…Ø² Ø¹Ø¨ÙˆØ± Ø¨Ø§ÛŒØ¯ Ø­Ø¯Ø§Ù‚Ù„ Û¶ Ø­Ø±Ù Ø¨Ø§Ø´Ø¯.",
        specialty: "ØªØ®ØµØµ",
        licenseNumber: "Ø´Ù…Ø§Ø±Ù‡ Ø¬ÙˆØ§Ø² Ø·Ø¨ÛŒ",
        yearsExperience: "Ø³Ø§Ù„â€ŒÙ‡Ø§ÛŒ ØªØ¬Ø±Ø¨Ù‡",
        consultationFee: "ÙÛŒØ³ Ù…Ø´ÙˆØ±Ù‡",
        homePlatform: "Ù¾Ù„ØªÙØ±Ù… ØªÙ„ÛŒâ€ŒØµØ­Øª Ø§ÙØºØ§Ù†Ø³ØªØ§Ù†",
        navFeatures: "ÙˆÛŒÚ˜Ú¯ÛŒâ€ŒÙ‡Ø§",
        navDoctors: "Ø¯Ø§Ú©ØªØ±Ø§Ù†",
        navHow: "Ø·Ø±ÛŒÙ‚Ù‡ Ú©Ø§Ø±",
        homeBadge: "Ø¯Ø³ØªØ±Ø³ÛŒ Ù…Ø·Ù…Ø¦Ù† Ø¨Ù‡ Ø®Ø¯Ù…Ø§Øª ØµØ­ÛŒ Ø¯ÛŒØ¬ÛŒØªØ§Ù„",
        homeTitle: "Ø¨Ø§ DARMAN Ø¯Ø§Ú©ØªØ± Ù¾ÛŒØ¯Ø§ Ú©Ù†ÛŒØ¯ØŒ Ù†ÙˆØ¨Øª Ø¨Ú¯ÛŒØ±ÛŒØ¯ Ùˆ Ù…Ø±Ø§Ù‚Ø¨Øª ØµØ­ÛŒ Ø®ÙˆØ¯ Ø±Ø§ Ù…Ø¯ÛŒØ±ÛŒØª Ú©Ù†ÛŒØ¯.",
        homeSubtitle: "DARMAN Ù…Ø±ÛŒØ¶Ø§Ù†ØŒ Ø¯Ø§Ú©ØªØ±Ø§Ù† Ùˆ Ø§Ø¯Ù…ÛŒÙ† Ø±Ø§ Ø¯Ø± ÛŒÚ© Ø³ÛŒØ³ØªÙ… Ø§Ù…Ù† ØµØ­ÛŒ ÙˆØµÙ„ Ù…ÛŒâ€ŒÚ©Ù†Ø¯. Ù…Ø±ÛŒØ¶Ø§Ù† Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ù†Ø¯ Ø¯Ø§Ú©ØªØ± Ø¬Ø³ØªØ¬Ùˆ Ú©Ù†Ù†Ø¯ØŒ Ù†ÙˆØ¨Øª Ø¨Ú¯ÛŒØ±Ù†Ø¯ØŒ Ø¯ÙˆØ§Ù‡Ø§ØŒ Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø±ØŒ Ø­Ø³Ø§Ø³ÛŒØªâ€ŒÙ‡Ø§ Ùˆ Ù…Ø¹Ù„ÙˆÙ…Ø§Øª ØµØ­ÛŒ Ø®ÙˆØ¯ Ø±Ø§ Ù…Ø¯ÛŒØ±ÛŒØª Ú©Ù†Ù†Ø¯.",
        searchPlaceholder: "Ø¬Ø³ØªØ¬ÙˆÛŒ Ø¯Ø§Ú©ØªØ±ØŒ ØªØ®ØµØµ ÛŒØ§ Ø´Ù‡Ø±",
        search: "Ø¬Ø³ØªØ¬Ùˆ",
        access: "Ø¯Ø³ØªØ±Ø³ÛŒ",
        userPortals: "Ø¨Ø®Ø´ Ú©Ø§Ø±Ø¨Ø±ÛŒ",
        healthRecords: "Ø§Ø³Ù†Ø§Ø¯ ØµØ­ÛŒ",
        samaCare: "DARMAN Care",
        online: "Ø¢Ù†Ù„Ø§ÛŒÙ†",
        verifiedDoctors: "Ù†ÙˆØ¨Øª Ø¨Ø§ Ø¯Ø§Ú©ØªØ±Ø§Ù† ØªØ§ÛŒÛŒØ¯ Ø´Ø¯Ù‡",
        chooseDoctor: "Ø§Ù†ØªØ®Ø§Ø¨ Ø¨Ø± Ø§Ø³Ø§Ø³ ØªØ®ØµØµØŒ Ø´Ù‡Ø±ØŒ ÙÛŒØ³ Ùˆ ØªØ¬Ø±Ø¨Ù‡.",
        nextAppointment: "Ù†ÙˆØ¨Øª Ø¨Ø¹Ø¯ÛŒ",
        generalConsultation: "Ù…Ø´ÙˆØ±Ù‡ Ø¹Ù…ÙˆÙ…ÛŒ",
        todayTime: "Ø§Ù…Ø±ÙˆØ² Â· Û´:Û³Û° Ø¹ØµØ±",
        confirm: "ØªØ§ÛŒÛŒØ¯",
        medication: "Ø¯ÙˆØ§Ù‡Ø§",
        labRequest: "Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø±",
        allergies: "Ø­Ø³Ø§Ø³ÛŒØªâ€ŒÙ‡Ø§",
        platformFeatures: "ÙˆÛŒÚ˜Ú¯ÛŒâ€ŒÙ‡Ø§ÛŒ Ù¾Ù„ØªÙØ±Ù…",
        everythingModernCare: "Ù‡Ù…Ù‡ Ú†ÛŒØ² Ø¨Ø±Ø§ÛŒ Ù…Ø±Ø§Ù‚Ø¨Øª ØµØ­ÛŒ Ù…Ø¯Ø±Ù†",
        builtFor: "Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯Ù‡ Ø¨Ø±Ø§ÛŒ Ù†ÙˆØ¨Øªâ€ŒØ¯Ù‡ÛŒ Ù…Ø±ÛŒØ¶Ø§Ù†ØŒ Ù…Ø¯ÛŒØ±ÛŒØª Ø¯Ø§Ú©ØªØ±Ø§Ù† Ùˆ Ú©Ù†ØªØ±Ù„ Ø§Ø¯Ù…ÛŒÙ†.",
        doctorSearch: "Ø¬Ø³ØªØ¬ÙˆÛŒ Ø¯Ø§Ú©ØªØ±",
        doctorSearchText: "Ø¬Ø³ØªØ¬Ùˆ Ø¨Ø± Ø§Ø³Ø§Ø³ ØªØ®ØµØµØŒ Ø´Ù‡Ø±ØŒ Ø¬Ù†Ø³ÛŒØªØŒ ÙÛŒØ³ØŒ ØªØ¬Ø±Ø¨Ù‡ Ùˆ ÙˆÙ‚Øªâ€ŒÙ‡Ø§ÛŒ Ù…ÙˆØ¬ÙˆØ¯.",
        appointmentBooking: "Ù†ÙˆØ¨Øªâ€ŒØ¯Ù‡ÛŒ",
        appointmentBookingText: "Ù…Ø±ÛŒØ¶Ø§Ù† Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ù†Ø¯ Ù†ÙˆØ¨Øª Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ú©Ù†Ù†Ø¯ Ùˆ Ø¯Ø§Ú©ØªØ±Ø§Ù† Ù‚Ø¨ÙˆÙ„ ÛŒØ§ Ø±Ø¯ Ú©Ù†Ù†Ø¯.",
        careCoordinationText: "Ø§Ø¯Ù…ÛŒÙ† Ùˆ ØªÛŒÙ… Ù…Ø±Ø§Ù‚Ø¨Øª Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ù†Ø¯ Ø¯Ø±Ø®ÙˆØ§Ø³Øªâ€ŒÙ‡Ø§ Ùˆ Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ù…Ø±ÛŒØ¶Ø§Ù† Ø±Ø§ Ù…Ø¯ÛŒØ±ÛŒØª Ú©Ù†Ù†Ø¯.",
        patientHealthProfile: "Ù¾Ø±ÙˆÙØ§ÛŒÙ„ ØµØ­ÛŒ Ù…Ø±ÛŒØ¶",
        patientHealthProfileText: "Ø­Ø³Ø§Ø³ÛŒØªâ€ŒÙ‡Ø§ØŒ ÛŒØ§Ø¯Ø¯Ø§Ø´Øª Ø¯ÙˆØ§ØŒ Ù¾Ù„Ø§Ù† ØªØ¯Ø§ÙˆÛŒ Ùˆ ØªØ§Ø±ÛŒØ®Ú†Ù‡ ÙˆÛŒØ²ÛŒØª Ø±Ø§ Ø°Ø®ÛŒØ±Ù‡ Ú©Ù†ÛŒØ¯.",
        doctorReviews: "Ù†Ø¸Ø±ÛŒØ§Øª Ø¯Ø§Ú©ØªØ±Ø§Ù†",
        doctorReviewsText: "Ù…Ø±ÛŒØ¶Ø§Ù† Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ù†Ø¯ Ø¨Ù‡ Ø¯Ø§Ú©ØªØ±Ø§Ù† Ø§Ù…ØªÛŒØ§Ø² Ø¯Ù‡Ù†Ø¯ Ùˆ Ø¨Ù‡ Ø¯ÛŒÚ¯Ø±Ø§Ù† Ú©Ù…Ú© Ú©Ù†Ù†Ø¯.",
        labCommunication: "Ø§Ø±ØªØ¨Ø§Ø· Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø±",
        labCommunicationText: "Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø± Ø¨Ø³Ø§Ø²ÛŒØ¯ Ùˆ ÙˆØ¶Ø¹ÛŒØª ØªØ³Øª Ø±Ø§ Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ú©Ù†ÛŒØ¯.",
        findCare: "Ø¯Ø±ÛŒØ§ÙØª Ø®Ø¯Ù…Ø§Øª ØµØ­ÛŒ",
        popularSpecialties: "ØªØ®ØµØµâ€ŒÙ‡Ø§ÛŒ Ù…Ø´Ù‡ÙˆØ±",
        bookAppointment: "Ú¯Ø±ÙØªÙ† Ù†ÙˆØ¨Øª",
        simpleProcess: "Ø±ÙˆÙ†Ø¯ Ø³Ø§Ø¯Ù‡",
        howSamaWorks: "DARMAN Ú†Ø·ÙˆØ± Ú©Ø§Ø± Ù…ÛŒâ€ŒÚ©Ù†Ø¯",
        createAccountStep: "Ø³Ø§Ø®Øª Ø­Ø³Ø§Ø¨",
        createAccountStepText: "Ù…Ø±ÛŒØ¶ØŒ Ø¯Ø§Ú©ØªØ± ÛŒØ§ Ø§Ø¯Ù…ÛŒÙ† ÙˆØ§Ø±Ø¯ Ø¨Ø®Ø´ Ù…Ø±Ø¨ÙˆØ·Ù‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯.",
        searchRequestStep: "Ø¬Ø³ØªØ¬Ùˆ Ùˆ Ø¯Ø±Ø®ÙˆØ§Ø³Øª",
        searchRequestStepText: "Ù…Ø±ÛŒØ¶ Ø¯Ø§Ú©ØªØ± Ø±Ø§ Ù¾ÛŒØ¯Ø§ Ú©Ø±Ø¯Ù‡ Ùˆ Ø¬Ø²Ø¦ÛŒØ§Øª Ù†ÙˆØ¨Øª Ø±Ø§ Ø§Ø±Ø³Ø§Ù„ Ù…ÛŒâ€ŒÚ©Ù†Ø¯.",
        doctorResponseStep: "Ù¾Ø§Ø³Ø® Ø¯Ø§Ú©ØªØ±",
        doctorResponseStepText: "Ø¯Ø§Ú©ØªØ± Ù†ÙˆØ¨Øª Ø±Ø§ Ù‚Ø¨ÙˆÙ„ØŒ Ø±Ø¯ ÛŒØ§ Ù…Ø¯ÛŒØ±ÛŒØª Ù…ÛŒâ€ŒÚ©Ù†Ø¯.",
        followUpStep: "Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ù…Ø±Ø§Ù‚Ø¨Øª",
        followUpStepText: "Ø§Ø³Ù†Ø§Ø¯ Ù…Ø±ÛŒØ¶ØŒ Ø­Ø³Ø§Ø³ÛŒØªâ€ŒÙ‡Ø§ØŒ Ø¯ÙˆØ§Ù‡Ø§ Ùˆ Ø¯Ø±Ø®ÙˆØ§Ø³Øªâ€ŒÙ‡Ø§ÛŒ Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø± Ù…Ù†Ø¸Ù… Ù…ÛŒâ€ŒÙ…Ø§Ù†Ø¯.",
        footerText: "Ù¾Ù„ØªÙØ±Ù… Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ ØªÙ„ÛŒâ€ŒØµØ­Øª Ø¨Ø±Ø§ÛŒ Ø§ÙØºØ§Ù†Ø³ØªØ§Ù†.",
        getStarted: "Ø´Ø±ÙˆØ¹ Ú©Ù†ÛŒØ¯",
    },
    ps: {
        language: "Ú˜Ø¨Ù‡",
        english: "Ø§Ù†Ú«Ù„ÛŒØ³ÙŠ",
        dari: "Ø¯Ø±ÙŠ",
        pashto: "Ù¾ÚšØªÙˆ",
        signIn: "Ù†Ù†ÙˆØªÙ„",
        signOut: "ÙˆØªÙ„",
        goHome: "Ú©ÙˆØ± Ù¾Ø§Ú¼Ù‡",
        loading: "Ø­Ø³Ø§Ø¨ Ù¾ÙˆØ±ØªÙ‡ Ú©ÛÚ–ÙŠ...",
        pleaseLogin: "Ù…Ù‡Ø±Ø¨Ø§Ù†ÙŠ ÙˆÚ©Ú“Ø¦ Ù„ÙˆÙ…Ú“ÛŒ Ù†Ù†ÙˆØ²Ø¦",
        noSession: "Ø³ØªØ§Ø³Ùˆ Ø¯ Ù†Ù†ÙˆØªÙ„Ùˆ Ù†Ø§Ø³ØªÙ‡ ÙˆÙ†Ù‡ Ù…ÙˆÙ†Ø¯Ù„ Ø´ÙˆÙ‡.",
        wrongAccount: "Ø¯ Ø­Ø³Ø§Ø¨ Ú‰ÙˆÙ„ Ù†Ø§Ø³Ù… Ø¯ÛŒ",
        wrongAccountText: "Ø¯Ø§ Ù¾Ø§Ú¼Ù‡ Ø¯ Ø¨Ù„ Ø­Ø³Ø§Ø¨ Ú‰ÙˆÙ„ Ù„Ù¾Ø§Ø±Ù‡ Ø¯Ù‡.",
        dashboard: "Ú‰Ø´Ø¨ÙˆØ±Ú‰",
        appointments: "Ù…Ù„Ø§Ù‚Ø§ØªÙˆÙ†Ù‡",
        doctors: "Ú‰Ø§Ú©Ù¼Ø±Ø§Ù†",
        patients: "Ù†Ø§Ø±ÙˆØºØ§Ù†",
        profile: "Ù¾Ø±ÙˆÙØ§ÛŒÙ„",
        reviews: "Ù†Ø¸Ø±ÙˆÙ†Ù‡",
        posts: "Ù¾ÙˆØ³Ù¼ÙˆÙ†Ù‡",
        careCoordination: "Ø¯ Ù¾Ø§Ù…Ù„Ø±Ù†Û Ù‡Ù…ØºÚ–ÙŠ",
        payments: "ØªØ§Ø¯ÛŒØ§Øª",
        users: "Ú©Ø§Ø±Ù†Ø§Ù†",
        email: "Ø§ÛŒÙ…ÛŒÙ„",
        password: "Ù¾Ø§Ø³ÙˆØ±Ú‰",
        fullName: "Ø¨Ø´Ù¾Ú“ Ù†ÙˆÙ…",
        phoneNumber: "Ø¯ Ù¼ÛŒÙ„ÛŒÙÙˆÙ† Ø´Ù…ÛØ±Ù‡",
        confirmPassword: "Ù¾Ø§Ø³ÙˆØ±Ú‰ ØªØ§ÛŒÛŒØ¯ Ú©Ú“Ø¦",
        createAccount: "Ø­Ø³Ø§Ø¨ Ø¬ÙˆÚ“ÙˆÙ„",
        login: "Ù†Ù†ÙˆØªÙ„",
        signup: "Ø«Ø¨Øª Ù†Ø§Ù…",
        signingIn: "Ù†Ù†ÙˆØªÙ„ Ø±ÙˆØ§Ù† Ø¯ÙŠ...",
        creatingAccount: "Ø­Ø³Ø§Ø¨ Ø¬ÙˆÚ“ÛÚ–ÙŠ...",
        enterEmailPassword: "Ù…Ù‡Ø±Ø¨Ø§Ù†ÙŠ ÙˆÚ©Ú“Ø¦ Ø§ÛŒÙ…ÛŒÙ„ Ø§Ùˆ Ù¾Ø§Ø³ÙˆØ±Ú‰ ÙˆÙ„ÛŒÚ©Ø¦.",
        passwordsNotMatch: "Ù¾Ø§Ø³ÙˆØ±Ú‰ÙˆÙ†Ù‡ Ø³Ø±Ù‡ Ø¨Ø±Ø§Ø¨Ø± Ù†Ù‡ Ø¯ÙŠ.",
        passwordLength: "Ù¾Ø§Ø³ÙˆØ±Ú‰ Ø¨Ø§ÛŒØ¯ Ù„Ú– ØªØ± Ù„Ú–Ù‡ Û¶ ØªÙˆØ±ÙŠ ÙˆÙŠ.",
        specialty: "ØªØ®ØµØµ",
        licenseNumber: "Ø¯ Ø·Ø¨ÙŠ Ø¬ÙˆØ§Ø² Ø´Ù…ÛØ±Ù‡",
        yearsExperience: "Ø¯ ØªØ¬Ø±Ø¨Û Ú©Ù„ÙˆÙ†Ù‡",
        consultationFee: "Ø¯ Ù…Ø´ÙˆØ±Û ÙÛŒØ³",
        homePlatform: "Ø¯ Ø§ÙØºØ§Ù†Ø³ØªØ§Ù† Ù¼ÛŒÙ„ÛŒ Ø±ÙˆØºØªÛŒØ§ Ù¾Ù„Ø§ØªÙÙˆØ±Ù…",
        navFeatures: "ÚØ§Ù†Ú«Ú“ØªÛŒØ§ÙˆÛ",
        navDoctors: "Ú‰Ø§Ú©Ù¼Ø±Ø§Ù†",
        navHow: "Ú…Ù†Ú«Ù‡ Ú©Ø§Ø± Ú©ÙˆÙŠ",
        homeBadge: "Ø¯ Ø¨Ø§ÙˆØ± ÙˆÚ“ Ú‰ÛŒØ¬ÛŒÙ¼Ù„ Ø±ÙˆØºØªÛŒØ§ÛŒÙŠ Ù„Ø§Ø³Ø±Ø³ÛŒ",
        homeTitle: "Ø¯ DARMAN Ù„Ù‡ Ù„Ø§Ø±Û Ú‰Ø§Ú©Ù¼Ø± Ù¾ÛŒØ¯Ø§ Ú©Ú“Ø¦ØŒ Ù…Ù„Ø§Ù‚Ø§Øª ÙˆÙ†ÛŒØ³Ø¦ Ø§Ùˆ Ø®Ù¾Ù„Ù‡ Ø±ÙˆØºØªÛŒØ§ÛŒÙŠ Ù¾Ø§Ù…Ù„Ø±Ù†Ù‡ ØªÙ†Ø¸ÛŒÙ… Ú©Ú“Ø¦.",
        homeSubtitle: "DARMAN Ù†Ø§Ø±ÙˆØºØ§Ù†ØŒ Ú‰Ø§Ú©Ù¼Ø±Ø§Ù† Ø§Ùˆ Ø§Ú‰Ù…ÛŒÙ† Ù¾Ù‡ ÛŒÙˆÙ‡ Ø®ÙˆÙ†Ø¯ÙŠ Ø±ÙˆØºØªÛŒØ§ÛŒÙŠ Ø³ÛŒØ³ØªÙ… Ú©Û Ù†ÚšÙ„ÙˆÙŠ. Ù†Ø§Ø±ÙˆØºØ§Ù† Ú©ÙˆÙ„ÛŒ Ø´ÙŠ Ú‰Ø§Ú©Ù¼Ø± ÙˆÙ„Ù¼ÙˆÙŠØŒ Ù…Ù„Ø§Ù‚Ø§Øª ÙˆÙ†ÛŒØ³ÙŠØŒ Ø¯ÙˆØ§ØŒ Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø±ØŒ Ø­Ø³Ø§Ø³ÛŒØªÙˆÙ†Ù‡ Ø§Ùˆ Ø±ÙˆØºØªÛŒØ§ÛŒÙŠ Ù…Ø¹Ù„ÙˆÙ…Ø§Øª ØªÙ†Ø¸ÛŒÙ… Ú©Ú“ÙŠ.",
        searchPlaceholder: "Ú‰Ø§Ú©Ù¼Ø±ØŒ ØªØ®ØµØµ ÛŒØ§ ÚšØ§Ø± ÙˆÙ„Ù¼ÙˆØ¦",
        search: "Ù„Ù¼ÙˆÙ†",
        access: "Ù„Ø§Ø³Ø±Ø³ÛŒ",
        userPortals: "Ú©Ø§Ø±Ù† Ø¨Ø±Ø®Û",
        healthRecords: "Ø±ÙˆØºØªÛŒØ§ÛŒÙŠ Ø§Ø³Ù†Ø§Ø¯",
        samaCare: "DARMAN Care",
        online: "Ø¢Ù†Ù„Ø§ÛŒÙ†",
        verifiedDoctors: "Ù„Ù‡ ØªØ§ÛŒÛŒØ¯ Ø´ÙˆÙˆ Ú‰Ø§Ú©Ù¼Ø±Ø§Ù†Ùˆ Ø³Ø±Ù‡ Ù…Ù„Ø§Ù‚Ø§Øª",
        chooseDoctor: "Ø¯ ØªØ®ØµØµØŒ ÚšØ§Ø±ØŒ ÙÛŒØ³ Ø§Ùˆ ØªØ¬Ø±Ø¨Û Ù„Ù‡ Ù…Ø®Û Ø§Ù†ØªØ®Ø§Ø¨.",
        nextAppointment: "Ø±Ø§ØªÙ„ÙˆÙ†Ú©ÛŒ Ù…Ù„Ø§Ù‚Ø§Øª",
        generalConsultation: "Ø¹Ù…ÙˆÙ…ÙŠ Ù…Ø´ÙˆØ±Ù‡",
        todayTime: "Ù†Ù† Â· Û´:Û³Û° Ù…Ø§ÚšØ§Ù…",
        confirm: "ØªØ§ÛŒÛŒØ¯",
        medication: "Ø¯ÙˆØ§",
        labRequest: "Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø± ØºÙˆÚšØªÙ†Ù‡",
        allergies: "Ø­Ø³Ø§Ø³ÛŒØªÙˆÙ†Ù‡",
        platformFeatures: "Ø¯ Ù¾Ù„Ø§ØªÙÙˆØ±Ù… ÚØ§Ù†Ú«Ú“ØªÛŒØ§ÙˆÛ",
        everythingModernCare: "Ø¯ Ø¹ØµØ±ÙŠ Ø±ÙˆØºØªÛŒØ§ÛŒÙŠ Ù¾Ø§Ù…Ù„Ø±Ù†Û Ù„Ù¾Ø§Ø±Ù‡ Ù‡Ø± Ú…Ù‡",
        builtFor: "Ø¯ Ù†Ø§Ø±ÙˆØº Ù…Ù„Ø§Ù‚Ø§ØªØŒ Ú‰Ø§Ú©Ù¼Ø± Ù…Ø¯ÛŒØ±ÛŒØª Ø§Ùˆ Ø§Ú‰Ù…ÛŒÙ† Ú©Ù†Ù¼Ø±ÙˆÙ„ Ù„Ù¾Ø§Ø±Ù‡ Ø¬ÙˆÚ“ Ø´ÙˆÛŒ.",
        doctorSearch: "Ø¯ Ú‰Ø§Ú©Ù¼Ø± Ù„Ù¼ÙˆÙ†",
        doctorSearchText: "Ø¯ ØªØ®ØµØµØŒ ÚšØ§Ø±ØŒ Ø¬Ù†Ø³ÛŒØªØŒ ÙÛŒØ³ØŒ ØªØ¬Ø±Ø¨Û Ø§Ùˆ ÙˆØ®Øª Ù„Ù‡ Ù…Ø®Û Ù„Ù¼ÙˆÙ†.",
        appointmentBooking: "Ø¯ Ù…Ù„Ø§Ù‚Ø§Øª Ù†ÛŒÙˆÙ„",
        appointmentBookingText: "Ù†Ø§Ø±ÙˆØºØ§Ù† Ú©ÙˆÙ„ÛŒ Ø´ÙŠ Ù…Ù„Ø§Ù‚Ø§Øª ÙˆØºÙˆØ§Ú“ÙŠ Ø§Ùˆ Ú‰Ø§Ú©Ù¼Ø±Ø§Ù† ÛŒÛ Ù‚Ø¨ÙˆÙ„ ÛŒØ§ Ø±Ø¯ Ú©Ú“ÙŠ.",
        careCoordinationText: "Ø§Ú‰Ù…ÛŒÙ† Ø§Ùˆ Ø¯ Ù¾Ø§Ù…Ù„Ø±Ù†Û Ù¼ÛŒÙ… Ø¯ Ù†Ø§Ø±ÙˆØºØ§Ù†Ùˆ ØºÙˆÚšØªÙ†Û Ø§Ùˆ ØªØ¹Ù‚ÛŒØ¨ÙˆÙ†Ù‡ Ù…Ø¯ÛŒØ±ÛŒØª Ú©ÙˆÙŠ.",
        patientHealthProfile: "Ø¯ Ù†Ø§Ø±ÙˆØº Ø±ÙˆØºØªÛŒØ§ÛŒÙŠ Ù¾Ø±ÙˆÙØ§ÛŒÙ„",
        patientHealthProfileText: "Ø­Ø³Ø§Ø³ÛŒØªÙˆÙ†Ù‡ØŒ Ø¯ Ø¯ÙˆØ§ ÛŒØ§Ø¯ÚšØªÙˆÙ†Ù‡ØŒ Ø¯ Ø¯Ø±Ù…Ù„Ù†Û Ù¾Ù„Ø§Ù† Ø§Ùˆ Ø¯ Ù„ÛŒØ¯Ù†Ùˆ ØªØ§Ø±ÛŒØ®Ú†Ù‡ Ø®ÙˆÙ†Ø¯ÙŠ Ú©Ú“Ø¦.",
        doctorReviews: "Ø¯ Ú‰Ø§Ú©Ù¼Ø± Ù†Ø¸Ø±ÙˆÙ†Ù‡",
        doctorReviewsText: "Ù†Ø§Ø±ÙˆØºØ§Ù† Ú©ÙˆÙ„ÛŒ Ø´ÙŠ Ú‰Ø§Ú©Ù¼Ø± ØªÙ‡ Ø¯Ø±Ø¬Ù‡ ÙˆØ±Ú©Ú“ÙŠ Ø§Ùˆ Ù†ÙˆØ±Ùˆ Ø³Ø±Ù‡ Ù…Ø±Ø³ØªÙ‡ ÙˆÚ©Ú“ÙŠ.",
        labCommunication: "Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø± Ø§Ú“ÛŒÚ©Ù‡",
        labCommunicationText: "Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø± ØºÙˆÚšØªÙ†Û Ø¬ÙˆÚ“Û Ø§Ùˆ Ø¯ Ù¼ÛŒØ³Ù¼ Ø­Ø§Ù„Øª ØªØ¹Ù‚ÛŒØ¨ Ú©Ú“Ø¦.",
        findCare: "Ø±ÙˆØºØªÛŒØ§ÛŒÙŠ Ø®Ø¯Ù…ØªÙˆÙ†Ù‡",
        popularSpecialties: "Ù…Ø´Ù‡ÙˆØ± ØªØ®ØµØµÙˆÙ†Ù‡",
        bookAppointment: "Ù…Ù„Ø§Ù‚Ø§Øª Ù†ÛŒÙˆÙ„",
        simpleProcess: "Ø³Ø§Ø¯Ù‡ Ù¾Ø±ÙˆØ³Ù‡",
        howSamaWorks: "DARMAN Ú…Ù†Ú«Ù‡ Ú©Ø§Ø± Ú©ÙˆÙŠ",
        createAccountStep: "Ø­Ø³Ø§Ø¨ Ø¬ÙˆÚ“ÙˆÙ„",
        createAccountStepText: "Ù†Ø§Ø±ÙˆØºØŒ Ú‰Ø§Ú©Ù¼Ø± ÛŒØ§ Ø§Ú‰Ù…ÛŒÙ† Ø®Ù¾Ù„ Ø§Ú“ÙˆÙ†Ø¯ Ù¾ÙˆØ±Ù¼Ù„ ØªÙ‡ Ù†Ù†ÙˆÚÙŠ.",
        searchRequestStep: "Ù„Ù¼ÙˆÙ† Ø§Ùˆ ØºÙˆÚšØªÙ†Ù‡",
        searchRequestStepText: "Ù†Ø§Ø±ÙˆØº Ú‰Ø§Ú©Ù¼Ø± Ù¾ÛŒØ¯Ø§ Ú©ÙˆÙŠ Ø§Ùˆ Ø¯ Ù…Ù„Ø§Ù‚Ø§Øª Ù…Ø¹Ù„ÙˆÙ…Ø§Øª Ù„ÛÚ–ÙŠ.",
        doctorResponseStep: "Ø¯ Ú‰Ø§Ú©Ù¼Ø± ÚÙˆØ§Ø¨",
        doctorResponseStepText: "Ú‰Ø§Ú©Ù¼Ø± Ù…Ù„Ø§Ù‚Ø§Øª Ù‚Ø¨ÙˆÙ„ØŒ Ø±Ø¯ ÛŒØ§ Ù…Ø¯ÛŒØ±ÛŒØª Ú©ÙˆÙŠ.",
        followUpStep: "Ø¯ Ù¾Ø§Ù…Ù„Ø±Ù†Û ØªØ¹Ù‚ÛŒØ¨",
        followUpStepText: "Ø¯ Ù†Ø§Ø±ÙˆØº Ø§Ø³Ù†Ø§Ø¯ØŒ Ø­Ø³Ø§Ø³ÛŒØªÙˆÙ†Ù‡ØŒ Ø¯ÙˆØ§ Ø§Ùˆ Ù„Ø§Ø¨Ø±Ø§ØªÙˆØ§Ø± ØºÙˆÚšØªÙ†Û Ù…Ù†Ø¸Ù… Ù¾Ø§ØªÛ Ú©ÛÚ–ÙŠ.",
        footerText: "Ø¯ Ø§ÙØºØ§Ù†Ø³ØªØ§Ù† Ù„Ù¾Ø§Ø±Ù‡ Ù…Ø³Ù„Ú©ÙŠ Ù¼ÛŒÙ„ÛŒ Ø±ÙˆØºØªÛŒØ§ Ù¾Ù„Ø§ØªÙÙˆØ±Ù….",
        getStarted: "Ù¾ÛŒÙ„ ÙˆÚ©Ú“Ø¦",
    },
};
const LanguageContext = createContext(null);
function getSafeLang() {
    if (typeof window === "undefined")
        return "en";
    const saved = window.localStorage.getItem(LANGUAGE_KEY);
    return saved === "fa" || saved === "ps" || saved === "en" ? saved : "en";
}
export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState(getSafeLang);
    const isRtl = lang === "fa" || lang === "ps";
    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = isRtl ? "rtl" : "ltr";
    }, [lang, isRtl]);
    const setLang = (newLang) => {
        setLangState(newLang);
        if (typeof window !== "undefined") {
            window.localStorage.setItem(LANGUAGE_KEY, newLang);
        }
    };
    const value = useMemo(() => ({
        lang,
        isRtl,
        setLang,
        t: (key) => dictionary[lang][key] || dictionary.en[key] || key,
    }), [lang, isRtl]);
    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context)
        return context;
    const safeLang = getSafeLang();
    const isRtl = safeLang === "fa" || safeLang === "ps";
    return {
        lang: safeLang,
        isRtl,
        setLang: (newLang) => {
            if (typeof window !== "undefined") {
                window.localStorage.setItem(LANGUAGE_KEY, newLang);
                document.documentElement.lang = newLang;
                document.documentElement.dir = newLang === "fa" || newLang === "ps" ? "rtl" : "ltr";
                window.location.reload();
            }
        },
        t: (key) => dictionary[safeLang][key] || dictionary.en[key] || key,
    };
}
export function LanguageSwitcher({ className = "" }) {
    const { lang, setLang, t } = useLanguage();
    return (<select value={lang} onChange={(e) => setLang(e.target.value)} aria-label={t("language")} className={`DARMAN-focus rounded-full border border-[#E5E2F0]/18 bg-[#0C0D21] px-3 py-2 text-sm font-extrabold text-[#E5E2F0] shadow-sm outline-none transition hover:border-[#037E76] ${className}`}>
      <option value="en">English</option>
      <option value="fa">Ø¯Ø±ÛŒ</option>
      <option value="ps">Ù¾ÚšØªÙˆ</option>
    </select>);
}
export function GlobalLanguageButton() {
    return (<div className="fixed bottom-4 right-4 z-50 print:hidden">
      <LanguageSwitcher />
    </div>);
}
export function DarmanLogo({ small = false, compact = false }) {
  if (small) {
    return (
      <span className="inline-flex items-center gap-2.5" aria-label="DARMAN درمان">
        <img src="/darman-logo.png" alt="" className="h-12 w-14 object-contain drop-shadow-sm" />
        {!compact && (
          <span className="leading-none">
            <span className="block text-lg font-black tracking-[0.12em] text-inherit">DARMAN</span>
            <span className="mt-1 block text-xs font-black text-[#0e9f8d]">درمان</span>
          </span>
        )}
      </span>
    );
  }
  return <img src="/darman-logo.png" alt="DARMAN درمان" className="h-28 w-auto max-w-full object-contain drop-shadow-md" />;
}
