import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FaStar } from "react-icons/fa";

function RatingModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (rating: any) => void;
}) {
  const [rating, setRating] = useState({
    rating1: 0,
    rating2: 0,
    rating3: 0,
    rating4: 0,
  });
  const [hover, setHover] = useState(0);
  const [hover2, setHover2] = useState(0);
  const [hover3, setHover3] = useState(0);
  const [hover4, setHover4] = useState(0);

  const handleSubmit = () => {
    onSubmit(rating);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex">
      <div className="bg-white rounded-md md:rounded-2xl m-auto md:py-5 pb-1 w-fit  max-h-[calc(100vh-80px)] overflow-y-scroll no-scrollbar">
        <div className="w-[100%] lg:px-5 flex max-w-[768px] relative">
          <button
            className="border border-gray-300 rounded-md p-1 mb-auto absolute top-0 sm:end-5 end-4"
            onClick={onClose}
          >
            <RxCross2 />
          </button>
        </div>
        <div className="w-full p-10">
          <h3 className="text-2xl mb-10">Rate Pharmacy</h3>
          <div className="w-full flex flex-col gap-7">
            <div className="flex gap-5">
              <h3 className="text-lg mt-1">Product : </h3>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`text-3xl ${star <= (hover || rating.rating1) ? "text-yellow-500" : "text-gray-300"}`}
                    onClick={() => setRating({ ...rating, rating1: star })}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-5">
              <h3 className="text-lg mt-1">Delivery : </h3>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`text-3xl ${star <= (hover2 || rating.rating2) ? "text-yellow-500" : "text-gray-300"}`}
                    onClick={() => setRating({ ...rating, rating2: star })}
                    onMouseEnter={() => setHover2(star)}
                    onMouseLeave={() => setHover2(0)}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-5">
              <h3 className="text-lg mt-1"> Service : </h3>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`text-3xl ${star <= (hover3 || rating.rating3) ? "text-yellow-500" : "text-gray-300"}`}
                    onClick={() => setRating({ ...rating, rating3: star })}
                    onMouseEnter={() => setHover3(star)}
                    onMouseLeave={() => setHover3(0)}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-5">
              <h3 className="text-lg mt-1">OverAll : </h3>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`text-3xl ${star <= (hover4 || rating.rating4) ? "text-yellow-500" : "text-gray-300"}`}
                    onClick={() => setRating({ ...rating, rating4: star })}
                    onMouseEnter={() => setHover4(star)}
                    onMouseLeave={() => setHover4(0)}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5 flex justify-center">
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded-md "
                onClick={handleSubmit}
                // disabled={rating1 === 0}
              >
                Submit Rating
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RatingModal;
