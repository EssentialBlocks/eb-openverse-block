import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import { safeUrl } from "./template-components/safeUrl";
import { Attribution } from "./template-components/displayImage";

const save = ({ attributes }) => {
  const {
    blockId,
    stylePreset,
    displayAttribution,
    attributionStyle,
    hoverEffect,
    classHook,
    imageurl,
    imageAttr,
    images,
  } = attributes;

  // More than one image: a grid. A single image keeps the markup it always had.
  const isGallery = Array.isArray(images) && images.length > 1;

  return (
    <div {...useBlockProps.save()}>
      {imageurl && (
        <div className={`eb-parent-wrapper eb-parent-${blockId} ${classHook}`}>
          <figure
            className={`eb-openverse-wrapper ${blockId} img-style-${stylePreset} ${attributionStyle}  ${hoverEffect}`}
            data-id={blockId}
          >
            {isGallery && (
              <div className="eb-openverse-gallery">
                {images.map(({ url, ...attr }, index) => (
                  <div
                    className="eb-openverse-gallery-item"
                    key={`${url}-${index}`}
                  >
                    <div className="image-wrapper">
                      <img src={url} alt={attr.title} />
                    </div>
                    {displayAttribution && <Attribution imageAttr={attr} />}
                  </div>
                ))}
              </div>
            )}

            {!isGallery && (
              <div className="image-wrapper">
                <img src={imageurl} alt={imageAttr.title} />
              </div>
            )}

            {!isGallery && displayAttribution && (
              <>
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
              </>
            )}
          </figure>
        </div>
      )}
    </div>
  );
};

export default save;
