import { useContext } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck, Gauge } from "lucide-react";
import { ApplyModalContext } from "../../../context/applyModalContext";
import { ActionCardBody, actionCardClass } from "./sectionPrimitives";

export const ApplyActionCards = ({ to }: { to?: string }) => {
  const openApply = useContext(ApplyModalContext);

  return (
    <div className={`grid h-full auto-rows-fr gap-4 ${to ? "md:grid-cols-2 lg:grid-cols-1" : ""}`}>
      <button type="button" onClick={openApply} className={actionCardClass}>
        <ActionCardBody
          icon={ClipboardCheck}
          title="Apply Now"
          description="Start your online application in a few simple steps."
          label="Start application"
        />
      </button>
      {to ? (
        <Link to={to} className={actionCardClass}>
          <ActionCardBody
            icon={Gauge}
            title="Check Eligibility"
            description="Get an indicative range for your profile before you apply."
            label="Open tool"
          />
        </Link>
      ) : null}
    </div>
  );
};
