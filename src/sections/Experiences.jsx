import { Timeline } from "../components/Timeline";
import { experiences } from "../constants";

const Experiences = () => (
  <div className="relative w-full">
    <Timeline data={experiences} />
  </div>
);

export default Experiences;