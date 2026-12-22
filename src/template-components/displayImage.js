import { __ } from "@wordpress/i18n";
import { safeUrl } from "./safeUrl";
import { isGallery } from "./imageHelpers";

// Title, creator and license line shown under an image.
export const Attribution = ({ imageAttr }) => (
  <div className="image-attribution">
    {imageAttr.title && (
      <span>
        {imageAttr.foreignUrl && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={safeUrl(imageAttr.foreignUrl)}
          >
            {imageAttr.title}
          </a>
        )}
        {!imageAttr.foreignUrl && imageAttr.title}
      </span>
    )}
    {/* // creator */}
    {imageAttr.creator && (
      <span>
        {__(" By ", "eb-openverse-block")}

        {imageAttr.creatorUrl && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={safeUrl(imageAttr.creatorUrl)}
          >
            {imageAttr.creator}
          </a>
        )}
        {!imageAttr.creatorUrl && imageAttr.creator}
      </span>
    )}
    {/* // licensed */}
    {imageAttr.license && (
      <span>
        {imageAttr.licenseUrl && (
          <>
            {__(" Is licensed under ", "eb-openverse-block")}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={safeUrl(imageAttr.licenseUrl)}
              className="licensed-wrap"
            >
              {imageAttr.license + " " + imageAttr.licenseVersion}
            </a>
          </>
        )}
        {!imageAttr.licenseUrl &&
          imageAttr.license + " " + imageAttr.licenseVersion}

        {__(" .", "eb-openverse-block")}
      </span>
    )}
  </div>
);

export default function DisplayImage(props) {
  const { attributes, onRemove } = props;

  const { imageurl, imageAttr, displayAttribution, images } = attributes;

  if (isGallery(attributes)) {
    return (
      <div className="eb-openverse-gallery">
        {images.map(({ url, ...attr }, index) => (
          <div className="eb-openverse-gallery-item" key={`${url}-${index}`}>
            <div className="image-wrapper">
              <img src={url} alt={attr.title} />
            </div>
            {displayAttribution && <Attribution imageAttr={attr} />}
            {onRemove && (
              <button
                type="button"
                className="eb-openverse-remove-image"
                aria-label={__("Remove image", "eb-openverse-block")}
                onClick={() => onRemove(index)}
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="image-wrapper">
        <img src={imageurl} alt={imageAttr.title} />
      </div>
      {displayAttribution && <Attribution imageAttr={imageAttr} />}
    </>
  );
}
