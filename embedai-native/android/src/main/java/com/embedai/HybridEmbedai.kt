package com.embedai

import android.graphics.Color
import android.view.View
import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.facebook.react.uimanager.ThemedReactContext
import com.margelo.nitro.embedai.*

@Keep
@DoNotStrip
class HybridEmbedai(val context: ThemedReactContext): HybridEmbedaiSpec() {
    // View
    override val view: View = View(context)

    // Props
    override var shouldStartAtEnd: Boolean = true
    override var scrollOnFooterSizeUpdate: EmbedaiScrollOnFooterSizeUpdate? = null
    override var scrollEndReachedThreshold: Double? = null
    override var additionalContentInsets: EmbedaiAdditionalContentInsetsProp? = null
    override var additionalScrollIndicatorInsets: EmbedaiScrollIndicatorInsets? = null
    override var mainScrollViewID: String? = null
    override var penultimateCellIndex: Double? = null
    override var shouldApplyContentInsets: Boolean? = null
    override var applyContentInsetDelay: Double? = null
    override var onWillApplyContentInsets: ((insets: EmbedaiContentInsets) -> Unit)? = null
    override var onScrolledNearEndChange: ((isNearEnd: Boolean) -> Unit)? = null

    // Methods
    override fun scrollToEnd(animated: Boolean?) {
        // TODO: Implement for Android
    }

    override fun scrollToIndexWhenBlankSizeReady(index: Double, animated: Boolean?, waitForKeyboardToEnd: Boolean?) {
        // TODO: Implement for Android
    }
}
