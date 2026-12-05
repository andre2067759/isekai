package com.eclissi.game;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public final class MainActivity extends Activity {
    private WebView game;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        game = new WebView(this);
        game.setBackgroundColor(Color.rgb(16, 19, 29));
        game.setOverScrollMode(View.OVER_SCROLL_NEVER);
        game.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        WebSettings settings = game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);

        game.addJavascriptInterface(new NativeBridge(), "EclissiAndroid");
        game.setWebViewClient(new WebViewClient());
        game.setWebChromeClient(new WebChromeClient());
        setContentView(game);
        game.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onPause() {
        if (game != null) {
            game.evaluateJavascript(
                "if(window.EclissiCampaign&&window.EclissiCampaign.saveState){window.EclissiCampaign.saveState();}",
                null
            );
            game.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (game != null) game.onResume();
    }

    @Override
    protected void onDestroy() {
        if (game != null) {
            game.evaluateJavascript(
                "if(window.EclissiCampaign&&window.EclissiCampaign.saveState){window.EclissiCampaign.saveState();}",
                null
            );
            game.destroy();
            game = null;
        }
        super.onDestroy();
    }

    public final class NativeBridge {
        @JavascriptInterface
        public boolean isNativeApp() {
            return true;
        }
    }
}
