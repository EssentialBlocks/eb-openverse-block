=== EB Openverse Block ===
Contributors: wpdevteam, re_enter_rupok, Asif2BD, rahat89, RahatSheikhLeon
Tags: Free images, openverse, stock photos, image block, images, photos, Gutenberg image block, WordPress images, EB Open Verse
Requires at least: 6.0
Requires PHP: 7.4
Tested up to: 7.2
Stable tag: 1.2.6
License: GPLv3 or later
License URI: http://www.gnu.org/licenses/gpl-3.0.html

Easily search & use royalty free images, stock photos, CC-licensed images from Openverse for your website.

== Description ==

**EB Openverse Block** helps you to add all amazing free stock photos, royalty free images, CC licensed images to your WordPress website in 1-click. Also, display images with attributes in an interactive manner using ready presets.

**STUNNING FEATURES:**

- Minimal configuration
- Direct download images from Openverse
- Easy search from 600+ million creative works
- Store images straight into the media library
- Automatically add image attributes (original image author, image name, etc.) as image caption


**Completely Customizable:** You can customize EB Openverse Block just the way you want.

**Super Light-weight:** No extra resources are used and it’s highly optimized for super fast loading & instant live editing.

**Dedicated Support:** We have an extraordinary support team ready to help you. Ask your questions in the support forum, we’ll get back to you immediately.


## 🚀 BACKED BY A TRUSTED TEAM ##

This Block is brought to you by [WPDeveloper](https://wpdeveloper.net), the team behind the most popular elements library [Essential Addons for Elementor](https://wordpress.org/plugins/essential-addons-for-elementor-lite/) (used by almost 1 million+ happy users from 180+ countries).

## 👨‍💻 DOCUMENTATION AND SUPPORT ##

- For documentation and tutorials go to our [documentation](https://essential-blocks.com/docs/)
- To report issue and contribution visit [Github](https://github.com/EssentialBlocks/eb-openverse-block).
- If you have any more questions, visit our support on the [Plugin's Forum](https://wordpress.org/support/plugin/eb-openverse-block).
- For more information about features, FAQs and documentation, check out our website at [WPDeveloper](https://wpdeveloper.com/).

## 🙌 JOIN THE COMMUNITY ##

🎦 Subscribe to our [Youtube Channel](https://www.youtube.com/wpdevelopernet/?sub_confirmation=1) to watch video tutorials on WordPress.

🤝 Join our [Facebook Community](https://www.facebook.com/groups/wpdeveloper.net/) & get connected with expert web creators like yourself.

🧡 LOVED EB Openverse Block? Rate us on WordPress Repository

🔥 GET FREEBIES FOR YOUR WORDPRESS SITE

Consider checking out our other WordPress solutions & boost your WordPress website:
💡 [Essential Blocks For Gutenberg](https://wordpress.org/plugins/essential-blocks/): Get all stunning & interactive Gutenberg blocks to design your website seamlessly

🔝 [Essential Addons For Elementor](https://wordpress.org/plugins/essential-addons-for-elementor-lite/): Most popular Elementor addons with 70+ widgets & ready blocks

☁ [Templately](https://wordpress.org/plugins/templately/): Free templates library for Elementor & Gutenberg along with the cloud collaboration for WordPress

🔔 [NotificationX](https://wordpress.org/plugins/notificationx/): Best Social Proof & FOMO Marketing Solution to increase conversion rates

📚 [BetterDocs](https://wordpress.org/plugins/betterdocs/): Best Documentation & Knowledge Base Plugin for WordPress to reduce manual support tickets & improve user experience.

⏰ [SchedulePress](https://wordpress.org/plugins/wp-scheduled-posts/): Advanced editorial calendar & complete solution for WordPress Post Scheduling, social sharing, missed scheduled alerts and more.

⭐ [ReviewX](https://wordpress.org/plugins/reviewx/): WooCommerce Product review plugin that allows users to submit product reviews with multiple criteria, photos, video and more

⚡ [Flexia](http://wordpress.org/plugins/flexia): Most lightweight, customizable & multipurpose theme for WordPress


== External services ==

= Openverse =

This plugin connects to the Openverse API (api.openverse.org), a WordPress.org project, to search openly licensed images and add them to your site. It is only contacted from the block editor, never from the front end of your site.

* Registration: when an administrator connects the site, the name and email address entered in the block are sent to Openverse to create API credentials. Openverse returns a client ID and secret, which are stored in this site's options.
* Access token: the stored client ID and secret are sent to Openverse to get a short-lived access token.
* Search: the search term and the selected filters (licence, type, size, extension, page) are sent to Openverse with that token.
* Importing an image: the chosen image is downloaded from the address Openverse returns, which is usually the original provider's site, and saved to the Media Library.

Openverse: [Terms of Service](https://docs.openverse.org/terms_of_service.html), [Privacy Policy](https://wordpress.org/about/privacy/).

= Google Fonts =

This plugin connects to Google Fonts to load the fonts you pick in an EB Openverse block's typography settings.

* When data is sent: on every front-end page that contains an EB Openverse block whose typography uses any font family other than Default or a system font (Arial, Tahoma, Verdana, Helvetica, Times New Roman, Trebuchet MS, Georgia).
* What is sent: the visitor's browser requests the stylesheet from fonts.googleapis.com and the font files from fonts.gstatic.com, so Google receives the visitor's IP address, user agent and the referring page, together with the requested font family names.

Google: [Terms of Service](https://policies.google.com/terms), [Privacy Policy](https://policies.google.com/privacy).

== Installation ==

= Modern Way: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For "EB Openverse Block".
3. Install in 1-click

= Old Way: =
1. Upload `eb-openverse-block` to the `/wp-content/plugins/` directory
2. Activate the plugin through the 'Plugins' menu in WordPress
3. Follow the [Documentation](https://essential-blocks.com/docs/)


== Frequently Asked Questions ==

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

== Changelog ==

= 1.2.6 - 22/12/2026 =
* Improved: Compatibility with WordPress 7.2

= 1.2.5 - 22/12/2026 =
* Added: Select multiple images and show them as a grid
* Fixed: Image import errors
* Fixed: Image search without API registration
* Fixed: PHP warning on token & registration requests
* Fixed: Inserter preview image
* Fixed: Editor settings conflict with other Essential Blocks plugins
* Improved: Custom CSS editor loads from the plugin instead of CDN
* Improved: Registration form labels & accessibility
* Improved: Switch controls visibility in block settings
* Improved: Compatibility with WordPress 7.2
* Few minor bug fixes & improvements

= 1.2.4 - 15/11/2026 =
* Fixed: Unsaved changes issue in editor
* Improved: Security enhancements
* Few minor bug fixes & improvements

= 1.2.3 - 12/11/2026 =
* Fixed: Frontend conflict with Essential Blocks
* Fixed: Openverse search conflict with Essential Blocks
* Fixed: Animation preview in editor
* Improved: Security enhancements
* Few minor bug fixes & improvements

= 1.2.2 - 26/10/2026 =
* Improved: Security enhancements
* Few minor bug fixes & improvements

= 1.2.1 - 23/09/2026 =
* Fixed: PHP 8.0–8.5 compatibility issues
* Fixed: WordPress version detection
* Fixed: Asset loading issues on newer WordPress versions
* Improved: Asset loading and overall stability
* Tested up to WordPress 7.1.2

= 1.2.0 - 15/06/2024 =
* Updated: Openverse API
* Improved: controls

= 1.0.2 - 23/04/2024 =
* Fixed: compatibility support with WordPress 6.5 version
* Improved: controls

= 1.0.1 - 23/11/2022 =
* Style handler update
* Few minor improvements

= 1.0.0 - 04/10/2022 =
* Initial Release
