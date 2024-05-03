import { useParams } from "react-router-dom";

const MakeACall = () => {
  const { userId } = useParams();

  return (
    <div>MakeACall: {userId} </div>
  )
}

export default MakeACall