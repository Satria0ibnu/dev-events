import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import {events} from "@/lib/constants";

const Page = () => {
  return (
    <section>
      <h1 className='text-center'>The Hub for every Dev You can`t miss</h1>
      <p className='mt-5 text-center'>Hackathons, Meetsup, and Conference. ALl in One Place</p>
      <ExploreBtn />

      <div className='space-y-7 mt-20'>
        <h3>Fetured Events</h3>
        <ul className='events'>
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;
