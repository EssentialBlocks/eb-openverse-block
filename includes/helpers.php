<?php

/**
 * Load google fonts.
 */

// Exit if accessed directly.
if (!defined('ABSPATH')) {
    exit;
}

class EB_Openverse_Helper
{

    private static $instance;

    /**
     * Registers the plugin.
     */
    public static function register()
    {
        if (null === self::$instance) {
            self::$instance = new self;
        }
        return self::$instance;
    }

    /**
     * The Constructor.
     */
    public function __construct()
    {
        add_action('admin_enqueue_scripts', array($this, 'enqueues'));
    }

    /**
     * Load fonts.
     *
     * @access public
     */
    public function enqueues()
    {
        global $pagenow;

        /**
         * Only for admin add/edit pages/posts
         */
        if ($pagenow == 'post-new.php' || $pagenow == 'post.php' || $pagenow == 'site-editor.php' || ($pagenow == 'themes.php' && !empty($_SERVER['QUERY_STRING']) && str_contains($_SERVER['QUERY_STRING'], 'gutenberg-edit-site'))) {

            $controls_dependencies = include EB_OPENVERSE_BLOCK_ADMIN_PATH . '/dist/modules.asset.php';
            wp_register_script(
                "eb-openverse-block-controls-util",
                EB_OPENVERSE_BLOCK_ADMIN_URL . 'dist/modules.js',
                array_merge($controls_dependencies['dependencies']),
                $controls_dependencies['version'],
                true
            );

            /*
             * `EbOpenverseBlockLocalize`, not `EssentialBlocksLocalize`.
             *
             * wp_localize_script() prints a plain global `var`. Every Essential
             * Blocks plugin printed the same name, so the last one printed replaced
             * everyone else's data, and the controls bundles read it lazily, long
             * after every `-js-extra` block has run. The build rebinds the bundle's
             * free `EssentialBlocksLocalize` / `eb_conditional_localize` references
             * onto `EbOpenverseBlockLocalize` / `EbOpenverseBlockConditionalLocalize`
             * (config/localize.js, config/modules.webpack.config.js); keep the
             * names in sync.
             */
            wp_localize_script('eb-openverse-block-controls-util', 'EbOpenverseBlockLocalize', array(
                'eb_wp_version' => (float) get_bloginfo('version'),
                'rest_rootURL' => get_rest_url(),
                // Where the Custom CSS editor (Monaco) finds the files this plugin ships,
                // so nothing is loaded from a CDN.
                'eb_plugins_url' => EB_OPENVERSE_BLOCK_ADMIN_URL,
                // StyleComponent builds the editor media queries from this; without
                // it they become `max-width: undefinedpx` and the browser drops every
                // tablet and mobile rule.
                'responsiveBreakpoints' => self::get_responsive_breakpoints(),
                // typography-control-v2 hides the Google font list only on "false".
                'googleFont'            => 'true',
                // ebConditionalRegisterBlockType() destructures `all_blocks` and
                // supportPanel indexes `all_blocks_default`; both must be objects.
                'all_blocks'            => (object) array(),
                'all_blocks_default'    => (object) array(),
            ));

            wp_localize_script('eb-openverse-block-controls-util', 'EBOpenVerseLocalize', array(
                'ajax_url' => admin_url( 'admin-ajax.php' ),
                'openverse_nonce' => wp_create_nonce('eb-openverse-nonce'),
                'openverse_item_nonce' => wp_create_nonce('eb-openverse-item-nonce'),
                'openverse_reg_nonce' => wp_create_nonce('eb-openverse-reg-nonce'),
                'openverse_auth_nonce' => wp_create_nonce('eb-openverse-auth-nonce'),
                // The inserter preview (src/index.js) loads
                // `${image_url}/block-preview/openverse.jpeg`; no trailing slash.
                'image_url' => EB_OPENVERSE_BLOCK_ADMIN_URL . 'assets/images',
            ));

            if ($pagenow == 'post-new.php' || $pagenow == 'post.php') {
                wp_localize_script('eb-openverse-block-controls-util', 'EbOpenverseBlockConditionalLocalize', array(
                    'editor_type' => 'edit-post'
                ));
            } else if ($pagenow == 'site-editor.php' || $pagenow == 'themes.php') {
                wp_localize_script('eb-openverse-block-controls-util', 'EbOpenverseBlockConditionalLocalize', array(
                    'editor_type' => 'edit-site'
                ));
            }

            wp_enqueue_style(
                'eb-openverse-block-controls-css',
                EB_OPENVERSE_BLOCK_ADMIN_URL . 'dist/modules.css',
                array(),
                $controls_dependencies['version'],
                'all'
            );
        }
    }

    /**
     * Responsive breakpoints handed to the editor controls.
     *
     * Defaults match the values the frontend style handler generates against
     * (lib/style-handler/style-handler.php: tablet 1024, mobile 767), so the
     * editor preview and the frontend stay in agreement. If Essential Blocks is
     * active and the user has customised its breakpoints, honour that instead.
     *
     * @return array{tablet:int,mobile:int}
     */
    public static function get_responsive_breakpoints()
    {
        $breakpoints = array(
            'tablet' => 1024,
            'mobile' => 767,
        );

        $eb_settings = get_option('eb_settings', array());
        if (empty($eb_settings['responsiveBreakpoints'])) {
            return $breakpoints;
        }

        $saved = $eb_settings['responsiveBreakpoints'];
        if (is_string($saved)) {
            $saved = json_decode($saved, true);
        }
        if (!is_array($saved)) {
            return $breakpoints;
        }

        // Validate before casting: absint() would turn a negative width into a
        // positive one, so -5 must be rejected outright rather than become 5.
        foreach (array('tablet', 'mobile') as $device) {
            if (isset($saved[$device]) && is_numeric($saved[$device]) && (int) $saved[$device] > 0) {
                $breakpoints[$device] = (int) $saved[$device];
            }
        }

        return $breakpoints;
    }

    public static function get_block_register_path($blockname, $blockPath)
    {
        if ((float) get_bloginfo('version') <= 5.6) {
            return $blockname;
        } else {
            return $blockPath;
        }
    }
}
EB_Openverse_Helper::register();