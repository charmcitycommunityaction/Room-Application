'use client';

import { useMemo, useState } from 'react';

const APPLICATION_FEE = 25;
const PROPERTY_NAME = 'Douglas Holt Management, LLC';
const PROPERTY_ADDRESS = '3917 Park Heights Ave, Baltimore, MD 21215';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dob: '',
  ssnLast4: '',
  governmentId: null,
  currentAddress: '',
  city: '',
  state: '',
  zip: '',
  moveInDate: '',
  roomType: '',
  monthlyIncome: '',
  employer: '',
  jobTitle: '',
  employmentLength: '',
  supervisorName: '',
  supervisorPhone: '',
  landlordName: '',
  landlordPhone: '',
  reasonForMoving: '',
  occupants: '1',
  evictions: 'no',
  felony: 'no',
  pets: 'no',
  smoking: 'no',
  bankruptcy: 'no',
  additionalInfo: '',
  consentBackground: false,
  consentCredit: false,
  consentAccuracy: false,
  agreeFee: false,
};

const steps = [
  { id: 1, title: 'Applicant' },
  { id: 2, title: 'Residence' },
  { id: 3, title: 'Employment' },
  { id: 4, title: 'Screening' },
  { id: 5, title: 'Payment' },
];

function StepBadge({ currentStep, step }) {
  const active = currentStep === step.id;
  const complete = currentStep > step.id;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-2xl border text-sm font-bold ${
          active || complete ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-300'
        }`}
      >
        {complete ? '✓' : step.id}
      </div>
      <span className="hidden text-sm font-medium text-slate-700 sm:inline">{step.title}</span>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-800">{label}</label>
      {children}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

function TextInput(props) {
  return (
    <input
      {...props}
      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-slate-500"
    />
  );
}

function SelectInput(props) {
  return (
    <select
      {...props}
      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-slate-500"
    />
  );
}

function TextArea(props) {
  return (
    <textarea
      {...props}
      className="min-h-[120px] w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-slate-500"
    />
  );
}

export default function Page() {
  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const progress = useMemo(() => (currentStep / steps.length) * 100, [currentStep]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateStep = () => {
    const nextErrors = {};

    if (currentStep === 1) {
      if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.';
      if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.';
      if (!form.email.trim()) nextErrors.email = 'Email is required.';
      if (!form.phone.trim()) nextErrors.phone = 'Phone is required.';
      if (!form.dob.trim()) nextErrors.dob = 'Date of birth is required.';
    }

    if (currentStep === 2) {
      if (!form.currentAddress.trim()) nextErrors.currentAddress = 'Current address is required.';
      if (!form.city.trim()) nextErrors.city = 'City is required.';
      if (!form.state.trim()) nextErrors.state = 'State is required.';
      if (!form.zip.trim()) nextErrors.zip = 'ZIP is required.';
      if (!form.moveInDate.trim()) nextErrors.moveInDate = 'Desired move-in date is required.';
      if (!form.roomType.trim()) nextErrors.roomType = 'Please select a room type.';
    }

    if (currentStep === 3) {
      if (!form.monthlyIncome.trim()) nextErrors.monthlyIncome = 'Monthly income is required.';
      if (!form.employer.trim()) nextErrors.employer = 'Employer is required.';
      if (!form.jobTitle.trim()) nextErrors.jobTitle = 'Job title is required.';
      if (!form.employmentLength.trim()) nextErrors.employmentLength = 'Employment length is required.';
    }

    if (currentStep === 4) {
      if (!form.consentBackground) nextErrors.consentBackground = 'Background screening consent is required.';
      if (!form.consentCredit) nextErrors.consentCredit = 'Credit screening consent is required.';
      if (!form.consentAccuracy) nextErrors.consentAccuracy = 'You must certify that your answers are accurate.';
    }

    if (currentStep === 5) {
      if (!form.agreeFee) nextErrors.agreeFee = 'You must acknowledge the non-refundable application fee.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setSubmitting(true);
    setSuccess(false);

    try {
      const payload = {
        ...form,
        applicationFee: APPLICATION_FEE,
        propertyName: PROPERTY_NAME,
        propertyAddress: PROPERTY_ADDRESS,
      };

      console.log('Submitting application payload:', payload);
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSuccess(true);
    } catch (error) {
      console.error(error);
      setErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
            <div className="space-y-5 p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                    Online Rental Application
                  </span>
                  <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Apply for a room online</h1>
                  <p className="mt-2 text-base text-slate-600">
                    Complete the application, authorize screening, and pay the non-refundable fee.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-right">
                  <p className="text-sm text-slate-500">Application fee</p>
                  <p className="text-2xl font-bold text-slate-900">${APPLICATION_FEE}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {steps.map((step) => (
                  <StepBadge key={step.id} currentStep={currentStep} step={step} />
                ))}
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-slate-900 transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="p-6 pt-0 md:p-8 md:pt-0">
              <form onSubmit={handleSubmit} className="space-y-8">
                {currentStep === 1 && (
                  <section className="grid gap-5 md:grid-cols-2">
                    <Field label="First name" error={errors.firstName}>
                      <TextInput value={form.firstName} onChange={(e) => updateField('firstName', e.target.value)} placeholder="First name" />
                    </Field>
                    <Field label="Last name" error={errors.lastName}>
                      <TextInput value={form.lastName} onChange={(e) => updateField('lastName', e.target.value)} placeholder="Last name" />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <TextInput type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} placeholder="name@email.com" />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <TextInput value={form.phone} onChange={(e) => updateField('phone', e.target.value)} placeholder="(555) 555-5555" />
                    </Field>
                    <Field label="Date of birth" error={errors.dob}>
                      <TextInput type="date" value={form.dob} onChange={(e) => updateField('dob', e.target.value)} />
                    </Field>
                    <Field label="SSN last 4">
                      <TextInput maxLength={4} value={form.ssnLast4} onChange={(e) => updateField('ssnLast4', e.target.value.replace(/\D/g, ''))} placeholder="1234" />
                    </Field>
                    <Field label="Government ID upload">
                      <TextInput type="file" accept="image/*,.pdf" onChange={(e) => updateField('governmentId', e.target.files?.[0] || null)} />
                    </Field>
                  </section>
                )}

                {currentStep === 2 && (
                  <section className="grid gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <Field label="Current address" error={errors.currentAddress}>
                        <TextInput value={form.currentAddress} onChange={(e) => updateField('currentAddress', e.target.value)} placeholder="Street address" />
                      </Field>
                    </div>
                    <Field label="City" error={errors.city}>
                      <TextInput value={form.city} onChange={(e) => updateField('city', e.target.value)} placeholder="City" />
                    </Field>
                    <Field label="State" error={errors.state}>
                      <TextInput value={form.state} onChange={(e) => updateField('state', e.target.value)} placeholder="State" />
                    </Field>
                    <Field label="ZIP" error={errors.zip}>
                      <TextInput value={form.zip} onChange={(e) => updateField('zip', e.target.value)} placeholder="ZIP" />
                    </Field>
                    <Field label="Desired move-in date" error={errors.moveInDate}>
                      <TextInput type="date" value={form.moveInDate} onChange={(e) => updateField('moveInDate', e.target.value)} />
                    </Field>
                    <Field label="Room type" error={errors.roomType}>
                      <SelectInput value={form.roomType} onChange={(e) => updateField('roomType', e.target.value)}>
                        <option value="">Select room type</option>
                        <option value="standard">Standard room</option>
                        <option value="premium">Premium room</option>
                        <option value="large">Large room</option>
                      </SelectInput>
                    </Field>
                    <Field label="Total occupants">
                      <TextInput value={form.occupants} onChange={(e) => updateField('occupants', e.target.value)} placeholder="1" />
                    </Field>
                    <div className="md:col-span-2">
                      <Field label="Reason for moving">
                        <TextArea value={form.reasonForMoving} onChange={(e) => updateField('reasonForMoving', e.target.value)} placeholder="Tell us why you are moving" />
                      </Field>
                    </div>
                  </section>
                )}

                {currentStep === 3 && (
                  <section className="grid gap-5 md:grid-cols-2">
                    <Field label="Monthly gross income" error={errors.monthlyIncome}>
                      <TextInput value={form.monthlyIncome} onChange={(e) => updateField('monthlyIncome', e.target.value)} placeholder="$4,000" />
                    </Field>
                    <Field label="Employer" error={errors.employer}>
                      <TextInput value={form.employer} onChange={(e) => updateField('employer', e.target.value)} placeholder="Employer name" />
                    </Field>
                    <Field label="Job title" error={errors.jobTitle}>
                      <TextInput value={form.jobTitle} onChange={(e) => updateField('jobTitle', e.target.value)} placeholder="Job title" />
                    </Field>
                    <Field label="Employment length" error={errors.employmentLength}>
                      <TextInput value={form.employmentLength} onChange={(e) => updateField('employmentLength', e.target.value)} placeholder="2 years" />
                    </Field>
                    <Field label="Supervisor name">
                      <TextInput value={form.supervisorName} onChange={(e) => updateField('supervisorName', e.target.value)} placeholder="Supervisor name" />
                    </Field>
                    <Field label="Supervisor phone">
                      <TextInput value={form.supervisorPhone} onChange={(e) => updateField('supervisorPhone', e.target.value)} placeholder="Supervisor phone" />
                    </Field>
                    <Field label="Current landlord">
                      <TextInput value={form.landlordName} onChange={(e) => updateField('landlordName', e.target.value)} placeholder="Landlord or property manager" />
                    </Field>
                    <Field label="Landlord phone">
                      <TextInput value={form.landlordPhone} onChange={(e) => updateField('landlordPhone', e.target.value)} placeholder="Landlord phone" />
                    </Field>
                  </section>
                )}

                {currentStep === 4 && (
                  <section className="space-y-6">
                    <div className="grid gap-5 md:grid-cols-2">
                      <Field label="Any prior evictions?">
                        <SelectInput value={form.evictions} onChange={(e) => updateField('evictions', e.target.value)}>
                          <option value="no">No</option>
                          <option value="yes">Yes</option>
                        </SelectInput>
                      </Field>
                      <Field label="Any felony convictions?">
                        <SelectInput value={form.felony} onChange={(e) => updateField('felony', e.target.value)}>
                          <option value="no">No</option>
                          <option value="yes">Yes</option>
                        </SelectInput>
                      </Field>
                      <Field label="Do you have pets?">
                        <SelectInput value={form.pets} onChange={(e) => updateField('pets', e.target.value)}>
                          <option value="no">No</option>
                          <option value="yes">Yes</option>
                        </SelectInput>
                      </Field>
                      <Field label="Do you smoke?">
                        <SelectInput value={form.smoking} onChange={(e) => updateField('smoking', e.target.value)}>
                          <option value="no">No</option>
                          <option value="yes">Yes</option>
                        </SelectInput>
                      </Field>
                      <Field label="Any bankruptcy history?">
                        <SelectInput value={form.bankruptcy} onChange={(e) => updateField('bankruptcy', e.target.value)}>
                          <option value="no">No</option>
                          <option value="yes">Yes</option>
                        </SelectInput>
                      </Field>
                    </div>

                    <Field label="Additional information">
                      <TextArea value={form.additionalInfo} onChange={(e) => updateField('additionalInfo', e.target.value)} placeholder="Explain anything you want us to consider" />
                    </Field>

                    <div className="space-y-4 rounded-2xl border border-slate-200 p-4">
                      <label className="flex items-start gap-3">
                        <input type="checkbox" checked={form.consentBackground} onChange={(e) => updateField('consentBackground', e.target.checked)} className="mt-1 h-4 w-4" />
                        <div>
                          <p className="font-semibold text-slate-900">I authorize a background check.</p>
                          <p className="text-sm text-slate-500">This may include rental, criminal, and identity screening as permitted by law.</p>
                          {errors.consentBackground ? <p className="text-sm text-red-600">{errors.consentBackground}</p> : null}
                        </div>
                      </label>
                      <label className="flex items-start gap-3">
                        <input type="checkbox" checked={form.consentCredit} onChange={(e) => updateField('consentCredit', e.target.checked)} className="mt-1 h-4 w-4" />
                        <div>
                          <p className="font-semibold text-slate-900">I authorize a credit check.</p>
                          <p className="text-sm text-slate-500">A consumer report may be obtained for tenant-screening purposes.</p>
                          {errors.consentCredit ? <p className="text-sm text-red-600">{errors.consentCredit}</p> : null}
                        </div>
                      </label>
                      <label className="flex items-start gap-3">
                        <input type="checkbox" checked={form.consentAccuracy} onChange={(e) => updateField('consentAccuracy', e.target.checked)} className="mt-1 h-4 w-4" />
                        <div>
                          <p className="font-semibold text-slate-900">I certify the information provided is true and complete.</p>
                          {errors.consentAccuracy ? <p className="text-sm text-red-600">{errors.consentAccuracy}</p> : null}
                        </div>
                      </label>
                    </div>
                  </section>
                )}

                {currentStep === 5 && (
                  <section className="space-y-6">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                      Your application data should be submitted to a secure backend and payment processor. Do not store full SSNs or raw card data directly in the frontend.
                    </div>

                    <div className="grid gap-4 rounded-2xl border border-slate-200 p-5 md:grid-cols-2">
                      <div>
                        <p className="text-sm text-slate-500">Property</p>
                        <p className="font-semibold text-slate-900">{PROPERTY_NAME}</p>
                        <p className="text-sm text-slate-600">{PROPERTY_ADDRESS}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Application fee</p>
                        <p className="text-3xl font-bold text-slate-900">${APPLICATION_FEE}</p>
                        <p className="text-sm text-slate-600">Non-refundable</p>
                      </div>
                    </div>

                    <label className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                      <input type="checkbox" checked={form.agreeFee} onChange={(e) => updateField('agreeFee', e.target.checked)} className="mt-1 h-4 w-4" />
                      <div>
                        <p className="font-semibold text-slate-900">I understand the application fee is non-refundable.</p>
                        <p className="text-sm text-slate-500">By submitting, I agree to pay the fee and continue to secure checkout.</p>
                        {errors.agreeFee ? <p className="text-sm text-red-600">{errors.agreeFee}</p> : null}
                      </div>
                    </label>

                    {success ? (
                      <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-green-800">
                        Application saved successfully. Next, connect your backend to redirect applicants to Stripe Checkout after submission.
                      </div>
                    ) : null}

                    {errors.submit ? <p className="text-sm text-red-600">{errors.submit}</p> : null}
                  </section>
                )}

                <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="rounded-2xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Back
                  </button>

                  {currentStep < steps.length ? (
                    <button type="button" onClick={nextStep} className="rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white">
                      Continue
                    </button>
                  ) : (
                    <button type="submit" disabled={submitting} className="rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white disabled:opacity-60">
                      {submitting ? 'Processing...' : `Submit & Continue to Pay $${APPLICATION_FEE}`}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>

        <aside>
          <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-200">
            <h2 className="text-xl font-bold text-slate-900">What this includes</h2>
            <p className="mt-1 text-sm text-slate-600">Built for room rentals and shared housing applications.</p>

            <div className="mt-5 space-y-4 text-sm text-slate-600">
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">Applicant details</p>
                <p>Name, phone, email, DOB, ID upload, and address.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">Income and rental history</p>
                <p>Employment, landlord contact, move-in date, and room preference.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">Screening consent</p>
                <p>Credit/background authorization and certification language.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">Fee collection ready</p>
                <p>Prepared for Stripe Checkout or any payment provider you connect.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
