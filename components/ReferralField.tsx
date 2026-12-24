import { referralOptions, type Referral } from "@/lib/referral";

type Props = {
  value: Referral;
  error: string;
  onChange: (value: Referral) => void;
};

export function ReferralField({ value, error, onChange }: Props) {
  const isFriend = value.source === "friend";
  return (
    <fieldset className="checkoutReferral">
      <legend className="formH">Who referred you to Flazzo?</legend>
      <div className="seg referralOptions">
        {referralOptions.map(({ source, label }) => (
          <label key={source}>
            <input
              className="srOnly"
              type="radio"
              name="referralSource"
              value={source}
              checked={value.source === source}
              onChange={() => onChange({ source, detail: "" })}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
      {value.source !== "none" && (
        <label>
          {isFriend ? "Friend’s WhatsApp number" : "Maid’s name or ID"}
          <input
            key={value.source}
            type={isFriend ? "tel" : "text"}
            value={value.detail}
            placeholder={isFriend ? "10-digit mobile number" : "e.g. Sunita or 0017"}
            autoComplete="off"
            maxLength={isFriend ? 24 : 80}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "referral-error" : undefined}
            onChange={(event) => onChange({ ...value, detail: event.target.value })}
          />
          {error && <span className="fieldError" id="referral-error">{error}</span>}
        </label>
      )}
    </fieldset>
  );
}
