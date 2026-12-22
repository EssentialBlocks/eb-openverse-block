import { __ } from "@wordpress/i18n";
import { useState, useEffect } from "@wordpress/element";
import { useInstanceId } from "@wordpress/compose";

export const ApiInfo = (props) => {
  // One form per unregistered block: ids must differ when several are in a post.
  const instanceId = useInstanceId(ApiInfo, "eb-openverse-api");
  const emailId = `${instanceId}-email`;
  const nameId = `${instanceId}-name`;
  const {
    attributes,
    setAttributes,
    loadingApi,
    setLoadingApi,
    openverseRegError,
    setOpenverseRegError,
    setShowForm,
  } = props;
  const { apiInfo } = attributes;

  // email validation
  const [emailError, setEmailError] = useState("");

  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);

    // return /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
  }

  const handleEmailChange = (e) => {
    var email = e.target.value;

    setAttributes({
      apiInfo: {
        ...apiInfo,
        email: email,
      },
    });
  };

  useEffect(() => {
    if (!isValidEmail(apiInfo.email)) {
      setEmailError("Email is invalid");
    } else {
      setEmailError("");
    }
  }, [apiInfo.email]);

  const handleNameChange = (e) => {
    var name = e.target.value;

    setAttributes({
      apiInfo: {
        ...apiInfo,
        name: name,
      },
    });
  };

  // Generate API
  const generateAPI = () => {
    setLoadingApi(true);

    let data = new FormData();
    data.append("action", "eb_get_registration");
    data.append(
      "openverse_reg_nonce",
      EBOpenVerseLocalize.openverse_reg_nonce
    );
    // search
    data.append("openverseEmail", apiInfo.email);
    data.append("openverseName", apiInfo.name);

    fetch(EBOpenVerseLocalize.ajax_url, {
      method: "POST",
      body: data,
    }) // wrapped
      .then((res) => res.json())
      .then((data) => {
        if (data.hasOwnProperty("client_id")) {
          setOpenverseRegError({
            status: true,
            type: "Success",
            message: data.msg,
          });

          let apiData = new FormData();

          apiData.append("action", "eb_openverse_token");
          apiData.append(
            "openverse_auth_nonce",
            EBOpenVerseLocalize.openverse_auth_nonce
          );

          return fetch(EBOpenVerseLocalize.ajax_url, {
            method: "POST",
            body: apiData,
          });
        } else {
          setLoadingApi(false);
          setOpenverseRegError({
            status: true,
            type: "Error",
            message: data.name[0],
          });
        }
      })
      .then((response) => response.json())
      .then((responseData) => {
        // console.log(typeof responseData, responseData);
        setShowForm(false);

        setLoadingApi(false);
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="api-info">
      <div className="openverse-field">
        <label htmlFor={emailId} className="openverse-label">
          {__("Email address", "eb-openverse-block")}
          <span className="openverse-required" aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          name="mail-form"
          id={emailId}
          aria-required="true"
          className="openverse-input"
          placeholder={__("e.g. you@example.com", "eb-openverse-block")}
          defaultValue={!apiInfo.email ? "" : apiInfo.email}
          onChange={(e) => handleEmailChange(e)}
        />
        {apiInfo.email && emailError && (
          <span className="eb-alert-error">{emailError}</span>
        )}
      </div>

      <div className="openverse-field">
        <label htmlFor={nameId} className="openverse-label">
          {__("Project name", "eb-openverse-block")}
          <span className="openverse-required" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id={nameId}
          aria-required="true"
          className="openverse-input"
          placeholder={__("e.g. My Awesome Website", "eb-openverse-block")}
          defaultValue={!apiInfo.name ? "" : apiInfo.name}
          onChange={(e) => handleNameChange(e)}
        />
      </div>

      {openverseRegError.status && openverseRegError.type == "Error" && (
        <span className="eb-alert-error">{openverseRegError.message}</span>
      )}
      <button
        className="openverse-api-btn"
        disabled={apiInfo.email && !emailError && apiInfo.name ? false : true}
        onClick={generateAPI}
      >
        {loadingApi
          ? __("Generating ........", "eb-openverse-block")
          : __("Generate API", "eb-openverse-block")}
      </button>
    </div>
  );
};
