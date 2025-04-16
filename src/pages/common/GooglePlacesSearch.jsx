import { useState, useRef, useCallback, useEffect } from "react";
import { useLoadScript } from "@react-google-maps/api";

const libraries = ["places"];

const GooglePlacesSearch = ({
  placeholder,
  value,
  onChange,
  onPlaceSelect,
  className,
  readOnly
}) => {
  const [predictions, setPredictions] = useState([]);
  const [showPredictions, setShowPredictions] = useState(false);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries,
  });

  // Effect to handle pre-filled value
  useEffect(() => {
    if (isLoaded && value && readOnly) {
      onPlaceSelect({
        name: value,
        placeId: null,
        location: null, 
        formattedAddress: value
      });
    }
  }, [isLoaded, value, readOnly, onPlaceSelect]);

  const getPlacePredictions = useCallback(
    (input) => {
      if (!isLoaded || readOnly) return;

      const service = new window.google.maps.places.AutocompleteService();

      service.getPlacePredictions(
        {
          input,
          componentRestrictions: { country: "ng" },
          types: ["geocode", "establishment"],
        },
        (results, status) => {
          if (
            status === window.google.maps.places.PlacesServiceStatus.OK &&
            results
          ) {
            setPredictions(results);
            setShowPredictions(true);
          } else {
            setPredictions([]);
            setShowPredictions(false);
          }
        }
      );
    },
    [isLoaded, readOnly]
  );

  const handleInputChange = (e) => {
    if (readOnly) return;
    const inputValue = e.target.value;
    onChange(e);
    getPlacePredictions(inputValue);
  };

  const handlePlaceSelect = (placeId, description) => {
    if (!isLoaded || readOnly) return;

    const placesService = new window.google.maps.places.PlacesService(
      document.createElement("div")
    );

    placesService.getDetails(
      {
        placeId: placeId,
        fields: ["geometry", "formatted_address", "name"],
      },
      (place, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          onPlaceSelect({
            name: description,
            placeId: placeId,
            location: {
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng(),
            },
            formattedAddress: place.formatted_address,
          });
        }
      }
    );

    setShowPredictions(false);
  };

  const handleClickOutside = useCallback((e) => {
    if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
      setShowPredictions(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  if (loadError) {
    return (
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={className}
        readOnly={readOnly}
      />
    );
  }

  return (
    <div ref={wrapperRef} className="relative w-full">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleInputChange}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`${
          className ||
          "input-email h-full w-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none"
        } ${readOnly ? 'cursor-not-allowed bg-white' : ''}`}
      />
      {isLoaded && !readOnly && showPredictions && predictions.length > 0 && (
        <ul className="absolute z-10 top-full left-0 right-0 bg-white border border-gray-200 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
          {predictions.map((prediction) => {
            const formattedDescription = prediction.description.replace(
              /, Nigeria$/,
              ""
            );

            return (
              <li
                key={prediction.place_id}
                className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() =>
                  handlePlaceSelect(prediction.place_id, formattedDescription)
                }
              >
                {formattedDescription}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default GooglePlacesSearch;