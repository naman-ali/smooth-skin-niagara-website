import * as React from "react";

const BarChartIcon = ({ color = "currentColor" }: { color?: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 20V10" />
    <path d="M12 20V4" />
    <path d="M6 20v-6" />
  </svg>
);

const HeartIcon = ({ color = "currentColor" }: { color?: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.7 7.7l1.1 1.1L12 21l7.7-7.7 1.1-1.1a5.5 5.5 0 0 0 0-7.7z" />
  </svg>
);

const CalendarIcon = ({ color = "currentColor" }: { color?: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4" />
    <path d="M8 2v4" />
    <path d="M3 10h18" />
  </svg>
);

const DollarIcon = ({ color = "currentColor" }: { color?: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2v20" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

export const laserFaqCategories = [
  {
    id: "results",
    label: "RESULTS & EFFECTIVENESS",
    heading: "Results, Sessions & Long-Term Outcomes",
    description:
      "Understand what kind of results to expect, how your treatment progresses, and why every treatment plan is a little different.",
    icon: BarChartIcon,
    questions: [
      {
        q: "How many laser hair removal sessions will I need?",
        a: (
          <>
            <p>
              Most clients need a series of approximately{" "}
              <strong>6–10 treatments</strong> for their best reduction.
            </p>
            <p>
              Hair grows in different cycles, and laser is most effective during
              the active growth phase, which is why several treatments are
              needed.
            </p>
            <p>
              Your exact treatment plan depends on the area being treated, your
              hair and skin type, and how your body responds.
            </p>
            <p>
              Learn more in our article:{" "}
              <a href="/blog/how-many-laser-hair-removal-sessions">
                How Many Laser Hair Removal Sessions Do You Need?
              </a>
            </p>
          </>
        ),
      },
      {
        q: "When will I start seeing results?",
        a: (
          <>
            <p>
              Many clients begin noticing{" "}
              <strong>
                slower, finer or patchier regrowth after their first few
                treatments
              </strong>
              .
            </p>
            <p>
              Results continue to improve progressively throughout the treatment
              series as more active hair follicles are treated.
            </p>
          </>
        ),
      },
      {
        q: "Is laser hair removal permanent?",
        a: (
          <>
            <p>
              Laser hair removal is best described as{" "}
              <strong>long-term hair reduction</strong>.
            </p>
            <p>
              After completing a treatment series, many clients experience
              significantly less hair, and any hair that returns is often finer
              and less noticeable.
            </p>
            <p>Occasional maintenance treatments may be needed over time.</p>
          </>
        ),
      },
      {
        q: "Will I need maintenance treatments?",
        a: (
          <>
            <p>Possibly.</p>
            <p>
              Hormonal changes, age, medications and the treatment area can
              influence future hair growth.
            </p>
            <p>
              Some clients choose occasional maintenance sessions once their
              initial treatment series is complete.
            </p>
          </>
        ),
      },
      {
        q: "Can laser hair removal help with ingrown hairs and razor bumps?",
        a: (
          <>
            <p>Yes.</p>
            <p>
              Because laser treatment reduces the amount and thickness of hair
              growing from the follicle, many clients also experience fewer{" "}
              <strong>
                ingrown hairs, razor bumps and irritation caused by shaving or
                waxing
              </strong>
              .
            </p>
          </>
        ),
      },
      {
        q: "Does laser hair removal work for hormonal hair growth or PCOS?",
        a: (
          <>
            <p>
              Laser can significantly reduce hormonally driven hair, but
              hormonal conditions such as PCOS can make regrowth more
              persistent, particularly on areas such as the face and chin.
            </p>
            <p>
              More sessions or periodic maintenance may be required, and we will
              discuss realistic expectations during your consultation.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: "comfort",
    label: "COMFORT & SUITABILITY",
    heading: "Is Laser Hair Removal Right for Me?",
    description:
      "Learn how treatment feels and whether laser is suitable for your skin, hair and treatment goals.",
    icon: HeartIcon,
    questions: [
      {
        q: "Does laser hair removal hurt?",
        a: (
          <>
            <p>
              Smooth Skin Niagara uses the <strong>Soprano ICE Platinum</strong>
              , which combines continuous cooling with an In-Motion treatment
              technique designed to keep treatments comfortable.
            </p>
            <p>
              Sensation varies from person to person and by treatment area, but
              many clients describe it as warmth, tingling or brief pinpricks
              rather than the pulling sensation associated with waxing.
            </p>
          </>
        ),
      },
      {
        q: "Is laser hair removal safe for darker skin tones?",
        a: (
          <>
            <p>
              The Soprano ICE Platinum combines three laser wavelengths and
              allows treatments to be customized according to your individual
              skin and hair characteristics.
            </p>
            <p>
              We assess your skin before treatment and select appropriate
              settings for you rather than using the same approach for every
              client.
            </p>
          </>
        ),
      },
      {
        q: "Does laser work on blonde, red, grey or very fine hair?",
        a: (
          <>
            <p>
              Laser works most predictably when the hair contains enough pigment
              for the laser to target.
            </p>
            <p>
              <strong>
                Very light blonde, white, grey and some red hair can be more
                difficult to treat.
              </strong>
            </p>
            <p>
              During your consultation, we can assess your hair and give you
              realistic expectations before you commit to a treatment plan.
            </p>
          </>
        ),
      },
      {
        q: "What areas can be treated?",
        a: (
          <>
            <p>
              Laser hair removal can be used on most areas where unwanted hair
              grows, including:
            </p>
            <ul
              className="m-0 pl-[20px] text-[var(--color-text-secondary)]"
              style={{ listStyle: "disc" }}
            >
              <li>Face</li>
              <li>Chin</li>
              <li>Upper lip</li>
              <li>Neck</li>
              <li>Underarms</li>
              <li>Arms</li>
              <li>Bikini</li>
              <li>Brazilian</li>
              <li>Legs</li>
              <li>Chest</li>
              <li>Back</li>
            </ul>
          </>
        ),
      },
      {
        q: "Can I have laser hair removal while pregnant?",
        a: (
          <>
            <p>
              Laser hair removal is an elective cosmetic treatment, so treatment
              is generally postponed during pregnancy.
            </p>
            <p>
              If you are pregnant or think you may be pregnant, please let us
              know and we can help you plan your treatments for a later date.
            </p>
          </>
        ),
      },
      {
        q: "Can clients under 18 have laser hair removal?",
        a: (
          <>
            <p>
              Clients under the age of 18 may be treated with the{" "}
              <strong>consent of a parent or legal guardian</strong>.
            </p>
            <p>
              A parent or guardian must review and confirm the consent form on
              the client&rsquo;s behalf before treatment begins. If you are
              booking for a minor, please let us know when scheduling your
              consultation.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: "preparation",
    label: "BEFORE & AFTER TREATMENT",
    heading: "Preparing for Your Appointment",
    description:
      "A few simple steps before and after treatment help keep your skin comfortable and allow us to treat the area effectively.",
    icon: CalendarIcon,
    questions: [
      {
        q: "Do I need to shave before my appointment?",
        a: (
          <>
            <p>Yes.</p>
            <p>
              We recommend{" "}
              <strong>
                shaving the treatment area, ideally the night before your
                appointment
              </strong>
              .
            </p>
            <p>
              This allows the laser to target the hair beneath the skin without
              excess hair sitting above the surface.
            </p>
          </>
        ),
      },
      {
        q: "Can I shave between laser appointments?",
        a: (
          <>
            <p>Yes.</p>
            <p>
              <strong>
                Shaving is the preferred method of hair removal between laser
                sessions
              </strong>{" "}
              and will not interfere with your results.
            </p>
          </>
        ),
      },
      {
        q: "Can I wax, tweeze, thread or sugar between sessions?",
        a: (
          <>
            <p>No.</p>
            <p>
              These methods remove the hair from the follicle, which removes the
              target the laser needs to treat.
            </p>
            <p>
              Avoid waxing, tweezing, threading and sugaring during your
              treatment series.
            </p>
          </>
        ),
      },
      {
        q: "Can I have laser hair removal if I've been tanning?",
        a: (
          <>
            <p>
              Please tell us about any{" "}
              <strong>recent sun exposure, tanning beds or self-tanner</strong>{" "}
              before your appointment.
            </p>
            <p>
              Recent tanning changes the pigment in your skin and may affect how
              your treatment should be performed.
            </p>
            <p>
              Depending on your skin, we may recommend waiting before treatment.
            </p>
          </>
        ),
      },
      {
        q: "Is there any downtime?",
        a: (
          <>
            <p>
              For most clients, there is <strong>little to no downtime</strong>,
              and normal daily activities can usually be resumed right away.
            </p>
            <p>
              Temporary redness, warmth or mild swelling around the follicles
              can occur and generally settles fairly quickly.
            </p>
          </>
        ),
      },
      {
        q: "Are there any side effects?",
        a: (
          <>
            <p>
              Temporary redness, mild swelling and sensitivity are among the
              most common reactions.
            </p>
            <p>
              Less common complications can include blistering, burns or changes
              in pigmentation, which is why appropriate treatment settings,
              preparation and aftercare are important.
            </p>
          </>
        ),
      },
      {
        q: "What should I tell you before treatment?",
        a: (
          <>
            <p>Please let us know about any:</p>
            <ul
              className="m-0 pl-[20px] text-[var(--color-text-secondary)]"
              style={{ listStyle: "disc" }}
            >
              <li>Medications</li>
              <li>Prescription skincare</li>
              <li>Recent tanning</li>
              <li>Skin conditions</li>
              <li>Previous reactions to laser</li>
              <li>Pregnancy</li>
              <li>Abnormal scarring</li>
              <li>Important medical changes</li>
            </ul>
            <p>
              This helps us determine the safest and most appropriate treatment
              approach for you.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: "pricing",
    label: "PRICING & APPOINTMENTS",
    heading: "Planning Your Treatment",
    description:
      "Find out what your appointments involve, how pricing works and what to expect during your consultation.",
    icon: DollarIcon,
    questions: [
      {
        q: "How long does a laser hair removal appointment take?",
        a: (
          <>
            <p>It depends on the treatment area.</p>
            <p>
              <strong>Small areas can take only a few minutes</strong>, while
              larger areas such as full legs or the back take longer.
            </p>
            <p>
              Once we know which areas you would like treated, we can give you a
              more accurate appointment time.
            </p>
          </>
        ),
      },
      {
        q: "How much does laser hair removal cost?",
        a: (
          <>
            <p>
              Pricing depends on the{" "}
              <strong>area or combination of areas being treated</strong>.
            </p>
            <p>
              We offer individual treatment areas as well as package options for
              clients treating multiple areas.
            </p>
            <p>
              You can view our pricing online or book a free consultation and we
              will help create the most suitable treatment plan for you.
            </p>
          </>
        ),
      },
      {
        q: "Can I combine several areas into one treatment plan?",
        a: (
          <>
            <p>Yes.</p>
            <p>
              If you would like to treat several areas, we can create a{" "}
              <strong>
                personalized package based on your treatment goals
              </strong>{" "}
              rather than making you plan each area separately.
            </p>
          </>
        ),
      },
      {
        q: "What happens during the free consultation?",
        a: (
          <>
            <p>Your consultation gives us an opportunity to understand your:</p>
            <ul
              className="m-0 pl-[20px] text-[var(--color-text-secondary)]"
              style={{ listStyle: "disc" }}
            >
              <li>Skin</li>
              <li>Hair</li>
              <li>Treatment areas</li>
              <li>Goals</li>
            </ul>
            <p>We will discuss:</p>
            <ul
              className="m-0 pl-[20px] text-[var(--color-text-secondary)]"
              style={{ listStyle: "disc" }}
            >
              <li>Expected results</li>
              <li>How many treatments you may need</li>
              <li>Preparation</li>
              <li>Pricing</li>
              <li>Any questions you have</li>
            </ul>
            <p>
              There is <strong>no pressure to commit to treatment</strong>.
            </p>
          </>
        ),
      },
      {
        q: "What laser does Smooth Skin Niagara use?",
        a: (
          <>
            <p>
              We use the <strong>Soprano ICE Platinum by Alma</strong>, an
              advanced diode laser system combining three wavelengths:
            </p>
            <ul
              className="m-0 pl-[20px] text-[var(--color-text-secondary)]"
              style={{ listStyle: "disc" }}
            >
              <li>
                <strong>755 nm</strong>
              </li>
              <li>
                <strong>810 nm</strong>
              </li>
              <li>
                <strong>1064 nm</strong>
              </li>
            </ul>
            <p>
              The system also uses integrated cooling technology to help keep
              treatments comfortable while allowing us to customize treatment
              for different skin and hair characteristics.
            </p>
          </>
        ),
      },
    ],
  },
];
