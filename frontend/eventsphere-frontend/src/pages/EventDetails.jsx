import { useParams } from "react-router-dom";


function EventDetails(){

  const {id} = useParams();

  return(

    <div>

     

      <div style={{padding:"40px"}}>

      <h2>Event Details</h2>

      <p>Event ID : {id}</p>

      <p>Full event information will be displayed here.</p>

      <button>
      Book Ticket
      </button>

      </div>

    </div>

  );

}

export default EventDetails;