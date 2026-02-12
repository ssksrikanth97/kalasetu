"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function ArtistOnboarding() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [step, setStep] = useState(1);

    // ... rest of state ...
    const [formData, setFormData] = useState({
        // Step 1: Personal Details
        artistName: "",
        dob: "",
        gender: "",
        danceForms: [] as string[],
        profilePhoto: null as File | null,
        bio: "",

        // Step 2: Training & Experience
        experienceYears: "",
        guruName: "",
        certification: null as File | null,
        experienceLevel: "", // Beginner, Intermediate, Professional

        // Step 3: Performance Experience
        performanceCount: "",
        performerType: "", // Solo, Group, Both
        signatureItem: "",

        // Step 4: Media & Portfolio
        galleryPhotos: [] as File[],
        videoLinks: "",
        awards: "",
        mediaCoverage: "",

        // Step 5: Pricing & Logistics
        feeRange: "",
        pricingType: "", // Fixed, Negotiable
        travelStayRequired: false,
        advancePercentage: "",
        gstApplicable: false,
        providesCostume: false,

        // Step 6: Consent
        consentAccuracy: false,
        consentTerms: false,
        consentContact: false,
    });

    // Handle Auth Redirect if needed - NO, using overlay approach

    // ... handlers ...
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        if (type === "checkbox") {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData((prev) => ({ ...prev, [name]: checked }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleDanceFormChange = (form: string) => {
        setFormData((prev) => ({
            ...prev,
            danceForms: prev.danceForms.includes(form)
                ? prev.danceForms.filter((f) => f !== form)
                : [...prev.danceForms, form],
        }));
    };

    const nextStep = () => setStep((s) => Math.min(6, s + 1));
    const prevStep = () => setStep((s) => Math.max(1, s - 1));

    const steps = [
        { title: "Personal Details" },
        { title: "Training & Experience" },
        { title: "Performance Experience" },
        { title: "Media & Portfolio" },
        { title: "Pricing & Logistics" },
        { title: "Consent & Declaration" },
    ];

    const danceFormsList = ["Bharatanatyam", "Kuchipudi", "Kathak", "Odissi", "Mohiniyattam", "Others"];

    if (status === "loading") return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;

    return (
        <div className={styles.container}>
            <div className={styles.modal} style={{ position: 'relative' }}>

                {/* Auth Overlay */}
                {status === "unauthenticated" && (
                    <div style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "rgba(255, 255, 255, 0.8)",
                        backdropFilter: "blur(5px)",
                        zIndex: 50,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        borderRadius: "1rem"
                    }}>
                        <h2 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#800000" }}>Join KalaSetu</h2>
                        <p style={{ marginBottom: "2rem", color: "#4b5563" }}>Please sign in or create an account to start your artist application.</p>
                        <div style={{ display: "flex", gap: "1rem" }}>
                            <Link
                                href="/login?callbackUrl=/onboarding/artist"
                                style={{
                                    padding: "0.75rem 2rem",
                                    background: "#111827",
                                    color: "white",
                                    borderRadius: "0.5rem",
                                    textDecoration: "none",
                                    fontWeight: "600"
                                }}
                            >
                                Sign In
                            </Link>
                            <Link
                                href="/register?role=ARTIST&callbackUrl=/onboarding/artist"
                                style={{
                                    padding: "0.75rem 2rem",
                                    background: "#800000",
                                    color: "white",
                                    borderRadius: "0.5rem",
                                    textDecoration: "none",
                                    fontWeight: "600"
                                }}
                            >
                                Register Now
                            </Link>
                        </div>
                    </div>
                )}

                {/* Sidebar */}
                <aside className={styles.sidebar}>
                    <div className={styles.logoContainer}>
                        <span className={styles.logoText}>KALASETU</span>
                        <span className={styles.logoBadge}>ARTISTS</span>
                    </div>

                    <h1 className={styles.sidebarTitle}>Artist Onboarding</h1>
                    <p className={styles.sidebarDesc}>
                        Join India's premier community of classical artists. Complete your profile to start receiving bookings.
                    </p>

                    <div className={styles.steps}>
                        {steps.map((s, idx) => (
                            <div
                                key={idx}
                                className={`${styles.step} ${step === idx + 1 ? styles.stepActive : ""} ${step > idx + 1 ? styles.stepCompleted : ""}`}
                            >
                                <div className={styles.stepNumber}>
                                    {step > idx + 1 ? "✓" : idx + 1}
                                </div>
                                <div className={styles.stepContent}>
                                    <h3>{s.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    <footer className={styles.sidebarFooter}>
                        Need help? Contact support@kalasetu.com
                    </footer>
                </aside>

                {/* Content */}
                <main className={styles.content}>
                    <button className={styles.closeBtn} onClick={() => router.push("/")}>
                        ✕
                    </button>

                    <div className={styles.sectionHeader}>
                        <p>Step {step} of 6</p>
                        <h2>{steps[step - 1].title}</h2>
                    </div>

                    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                        {/* STEP 1: PERSONAL DETAILS */}
                        {step === 1 && (
                            <>
                                <div className={styles.grid}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>ARTIST NAME <span className={styles.required}>*</span></label>
                                        <input
                                            type="text"
                                            name="artistName"
                                            className={styles.input}
                                            placeholder="Enter your professional name"
                                            value={formData.artistName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>DATE OF BIRTH <span className={styles.required}>*</span></label>
                                        <input
                                            type="date"
                                            name="dob"
                                            className={styles.input}
                                            value={formData.dob}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>GENDER <span className={styles.required}>*</span></label>
                                    <select
                                        name="gender"
                                        className={styles.select}
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                        <option value="prefer-not-to-say">Prefer not to say</option>
                                    </select>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>DANCE FORM (Select all that apply) <span className={styles.required}>*</span></label>
                                    <div className={styles.checkboxGroup}>
                                        {danceFormsList.map((form) => (
                                            <label key={form} className={styles.checkboxLabel}>
                                                <input
                                                    type="checkbox"
                                                    checked={formData.danceForms.includes(form)}
                                                    onChange={() => handleDanceFormChange(form)}
                                                />
                                                {form}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>PROFILE PHOTO <span className={styles.required}>*</span></label>
                                    <div className={styles.uploadArea}>
                                        <span className={styles.uploadIcon}>📸</span>
                                        <span className={styles.uploadText}>Click to upload or drag and drop</span>
                                        <span className={styles.uploadHint}>JPG, PNG up to 5MB</span>
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>SHORT BIO <span className={styles.required}>*</span></label>
                                    <textarea
                                        name="bio"
                                        className={styles.textarea}
                                        placeholder="Tell us about your artistic journey..."
                                        maxLength={300}
                                        value={formData.bio}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <span className={styles.charCount}>{formData.bio.length}/300 characters</span>
                                </div>
                            </>
                        )}

                        {/* STEP 2: TRAINING & EXPERIENCE */}
                        {step === 2 && (
                            <>
                                <div className={styles.grid}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>YEARS OF TRAINING <span className={styles.required}>*</span></label>
                                        <input
                                            type="number"
                                            name="experienceYears"
                                            className={styles.input}
                                            placeholder="e.g. 10"
                                            value={formData.experienceYears}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>GURU / INSTITUTION NAME <span className={styles.required}>*</span></label>
                                        <input
                                            type="text"
                                            name="guruName"
                                            className={styles.input}
                                            placeholder="Name of your primary Guru"
                                            value={formData.guruName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>CERTIFICATION / DEGREE (OPTIONAL)</label>
                                    <div className={styles.uploadArea}>
                                        <span className={styles.uploadIcon}>📄</span>
                                        <span className={styles.uploadText}>Upload PDF or Image</span>
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>EXPERIENCE LEVEL <span className={styles.required}>*</span></label>
                                    <div className={styles.optionsGrid}>
                                        {["Beginner", "Intermediate", "Professional"].map((level) => (
                                            <label
                                                key={level}
                                                className={`${styles.optionLabel} ${formData.experienceLevel === level ? styles.optionSelected : ""}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="experienceLevel"
                                                    value={level}
                                                    checked={formData.experienceLevel === level}
                                                    onChange={handleInputChange}
                                                />
                                                {level}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        {/* STEP 3: PERFORMANCE EXPERIENCE */}
                        {step === 3 && (
                            <>
                                <div className={styles.grid}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>APPROX. NO. OF PERFORMANCES <span className={styles.required}>*</span></label>
                                        <input
                                            type="number"
                                            name="performanceCount"
                                            className={styles.input}
                                            placeholder="Total shows performed"
                                            value={formData.performanceCount}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>SIGNATURE ITEM <span className={styles.required}>*</span></label>
                                        <input
                                            type="text"
                                            name="signatureItem"
                                            className={styles.input}
                                            placeholder="Example: Varnam, Thillana"
                                            value={formData.signatureItem}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>PERFORMER TYPE <span className={styles.required}>*</span></label>
                                    <div className={styles.optionsGrid}>
                                        {["Solo", "Group", "Both"].map((type) => (
                                            <label
                                                key={type}
                                                className={`${styles.optionLabel} ${formData.performerType === type ? styles.optionSelected : ""}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="performerType"
                                                    value={type}
                                                    checked={formData.performerType === type}
                                                    onChange={handleInputChange}
                                                />
                                                {type}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        {/* STEP 4: MEDIA & PORTFOLIO */}
                        {step === 4 && (
                            <>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>PERFORMANCE PHOTOS <span className={styles.required}>*</span></label>
                                    <div className={styles.uploadArea}>
                                        <span className={styles.uploadIcon}>🖼️</span>
                                        <span className={styles.uploadText}>Upload Minimum 3 images</span>
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>VIDEO LINKS (YOUTUBE / VIMEO)</label>
                                    <input
                                        type="text"
                                        name="videoLinks"
                                        className={styles.input}
                                        placeholder="Paste URLs separated by commas"
                                        value={formData.videoLinks}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>AWARDS & RECOGNITIONS</label>
                                    <textarea
                                        name="awards"
                                        className={styles.textarea}
                                        placeholder="List major awards or recognitions..."
                                        value={formData.awards}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>MEDIA COVERAGE</label>
                                    <textarea
                                        name="mediaCoverage"
                                        className={styles.textarea}
                                        placeholder="Links to press articles or coverage..."
                                        value={formData.mediaCoverage}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </>
                        )}

                        {/* STEP 5: PRICING & LOGISTICS */}
                        {step === 5 && (
                            <>
                                <div className={styles.grid}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>PERFORMANCE FEE RANGE <span className={styles.required}>*</span></label>
                                        <input
                                            type="text"
                                            name="feeRange"
                                            className={styles.input}
                                            placeholder="e.g. ₹20,000 - ₹50,000"
                                            value={formData.feeRange}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>ADVANCE REQUIRED (%) <span className={styles.required}>*</span></label>
                                        <input
                                            type="number"
                                            name="advancePercentage"
                                            className={styles.input}
                                            placeholder="e.g. 25"
                                            value={formData.advancePercentage}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>PRICING TYPE <span className={styles.required}>*</span></label>
                                    <div className={styles.optionsGrid}>
                                        {["Fixed", "Negotiable"].map((type) => (
                                            <label
                                                key={type}
                                                className={`${styles.optionLabel} ${formData.pricingType === type ? styles.optionSelected : ""}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="pricingType"
                                                    value={type}
                                                    checked={formData.pricingType === type}
                                                    onChange={handleInputChange}
                                                />
                                                {type}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className={styles.toggleRow}>
                                    <span className={styles.toggleLabel}>Travel & Stay Required?</span>
                                    <label className={styles.switch}>
                                        <input
                                            type="checkbox"
                                            name="travelStayRequired"
                                            checked={formData.travelStayRequired}
                                            onChange={(e) => setFormData(prev => ({ ...prev, travelStayRequired: e.target.checked }))}
                                        />
                                        <span className={styles.slider}></span>
                                    </label>
                                </div>

                                <div className={styles.toggleRow}>
                                    <span className={styles.toggleLabel}>GST Applicable?</span>
                                    <label className={styles.switch}>
                                        <input
                                            type="checkbox"
                                            name="gstApplicable"
                                            checked={formData.gstApplicable}
                                            onChange={(e) => setFormData(prev => ({ ...prev, gstApplicable: e.target.checked }))}
                                        />
                                        <span className={styles.slider}></span>
                                    </label>
                                </div>

                                <div className={styles.toggleRow}>
                                    <span className={styles.toggleLabel}>Provides Own Costume?</span>
                                    <label className={styles.switch}>
                                        <input
                                            type="checkbox"
                                            name="providesCostume"
                                            checked={formData.providesCostume}
                                            onChange={(e) => setFormData(prev => ({ ...prev, providesCostume: e.target.checked }))}
                                        />
                                        <span className={styles.slider}></span>
                                    </label>
                                </div>
                            </>
                        )}

                        {/* STEP 6: CONSENT & DECLARATION */}
                        {step === 6 && (
                            <div className={styles.declarations}>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        checked={formData.consentAccuracy}
                                        onChange={(e) => setFormData(prev => ({ ...prev, consentAccuracy: e.target.checked }))}
                                        required
                                    />
                                    I confirm all details provided are accurate.
                                </label>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        checked={formData.consentTerms}
                                        onChange={(e) => setFormData(prev => ({ ...prev, consentTerms: e.target.checked }))}
                                        required
                                    />
                                    I agree to KalaSetu Terms & Conditions.
                                </label>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        checked={formData.consentContact}
                                        onChange={(e) => setFormData(prev => ({ ...prev, consentContact: e.target.checked }))}
                                        required
                                    />
                                    I allow organizers to contact me for events.
                                </label>
                            </div>
                        )}

                        <footer className={styles.footer}>
                            {step > 1 ? (
                                <button type="button" className={styles.backBtn} onClick={prevStep}>
                                    Back
                                </button>
                            ) : (
                                <div></div>
                            )}
                            {step < 6 ? (
                                <button type="button" className={styles.nextBtn} onClick={nextStep}>
                                    Next Step <span>→</span>
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className={styles.nextBtn}
                                    onClick={async (e) => {
                                        e.preventDefault();
                                        try {
                                            const res = await fetch("/api/onboarding/artist", {
                                                method: "POST",
                                                headers: { "Content-Type": "application/json" },
                                                body: JSON.stringify(formData),
                                            });

                                            if (res.ok) {
                                                alert("Application Submitted Successfully! Our team will review your profile.");
                                                router.push("/");
                                            } else {
                                                const err = await res.json();
                                                alert(err.error || "Submission failed. Please try again.");
                                            }
                                        } catch (error) {
                                            console.error("Submission error:", error);
                                            alert("An unexpected error occurred.");
                                        }
                                    }}
                                >
                                    Submit Application <span>✨</span>
                                </button>
                            )}
                        </footer>
                    </form>
                </main>
            </div>
        </div>
    );
}
