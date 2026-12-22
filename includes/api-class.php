<?php
/**
 * Handles api functionality
 **/
defined( 'ABSPATH' ) || exit;

class EB_Openverse_Blocks_Api {

	/**
	 * Get data for specific endpoints
	 *
	 * @param string $url
	 * @param array  $params
	 * @param array  $header
	 * @param array  $options
	 * @return false|object
     */
    public static function get( $url, $params = array(), $header = array(), $options = array() ) {
        if ( empty( $url ) ) {
            return false;
        }
        if ( empty( $params ) ) {
            return self::remote_get( $url, $header, $options );
        }

        $url = rtrim( $url, '/' ) . '?';

        foreach ( $params as $key => $param ) {
            // Encode each value so user input cannot add parameters of its own.
            $url .= rawurlencode( (string) $key ) . '=' . rawurlencode( (string) $param ) . '&';
        }
        $url = rtrim( $url, '&' );
        return self::remote_get( $url, $header, $options );
    }

    /**
     * @param string $url
     * @param array  $data
     * @param string $key
     * @param array  $headers
     * @param array  $options Request options for wp_remote_post(), e.g. timeout.
     * @return array|bool|mixed|object|string
     */
    public static function post( $url, $data = array(), $key = '', $headers = array(), $options = array() ) {
        if ( empty( $url ) ) {
            return false;
        }
        return self::remote_post( $url, $data, $key, $headers, $options );
    }

    /**
     * Get data from api
     *
     * @param string $url
     * @param string $api_key
     * @param array  $options
     * @return object
     */
    private static function remote_get( $url, $header = array(), $options = array() ) {

        $options = array_merge(
            $header,
            $options
        );

        $response = wp_remote_get(
            $url,
            $options
        );

        if ( is_array( $response ) && isset( $response['response'] ) ) {
            if ( $response['response']['code'] === 200 ) {
                return wp_send_json_success( $response['body'] );
            } else {
                wp_send_json_error( $response['body'] );
            }
        } else {
            wp_send_json_error( 'Something went wrong!' );
        }
    }

    /**
     * Post data to api
     *
     * @param string $url
     * @param array  $data
     * @param bool   $token
     * @param array  $headers
     * @param array  $options
     * @return array|mixed|object
     */
    private static function remote_post( $url, $data, $apiKey = '', $headers = array(), $options = array() ) {
        // Body and headers are built below and are not taken from $options.
        $request = array_diff_key( (array) $options, array_flip( array( 'body', 'headers' ) ) );

        if ( ! empty( $data ) ) {
            $request['body'] = $data;
        }

        if ( is_string( $apiKey ) && '' !== $apiKey ) {
            $request['headers']['X-API-KEY'] = $apiKey;
        }
        if ( ! empty( $headers ) ) {
            $request['headers'] = array_merge( $request['headers'] ?? array(), $headers );
        }
        $response = wp_remote_post( $url, $request );
        if ( is_wp_error( $response ) ) {
            $error_message = $response->get_error_message();
            return array(
                'status'  => 'error',
                'message' => 'Something went wrong: ' . $error_message,
            );
        }
        return json_decode( $response['body'] );
    }


    public static function makeRequestHeader( $headers = array() ) {
        return array(
            'headers' => $headers,
        );
    }
}
