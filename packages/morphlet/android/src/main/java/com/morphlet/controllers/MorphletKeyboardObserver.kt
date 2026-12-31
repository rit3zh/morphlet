package com.morphlet.controllers

import android.view.View
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsAnimationCompat
import androidx.core.view.WindowInsetsCompat

class MorphletKeyboardObserver(private val controller: MorphletController) {

  private var isAnimating = false

  fun observe(view: View) {
    isAnimating = false
    ViewCompat.setOnApplyWindowInsetsListener(view) { _, insets ->
      controller.keyboardWillChange(heightIn(insets), isAnimating)
      controller.insetsDidChange()
      insets
    }
    ViewCompat.setWindowInsetsAnimationCallback(
      view,
      object : WindowInsetsAnimationCompat.Callback(DISPATCH_MODE_CONTINUE_ON_SUBTREE) {
        override fun onPrepare(animation: WindowInsetsAnimationCompat) {
          if (movesKeyboard(animation)) isAnimating = true
        }

        override fun onProgress(
          insets: WindowInsetsCompat,
          runningAnimations: MutableList<WindowInsetsAnimationCompat>,
        ): WindowInsetsCompat {
          if (runningAnimations.any { movesKeyboard(it) }) controller.keyboardDidMove(heightIn(insets))
          return insets
        }

        override fun onEnd(animation: WindowInsetsAnimationCompat) {
          if (!movesKeyboard(animation)) return
          isAnimating = false
          controller.keyboardDidSettle()
        }
      },
    )
  }

  private fun movesKeyboard(animation: WindowInsetsAnimationCompat): Boolean =
    animation.typeMask and WindowInsetsCompat.Type.ime() != 0

  private fun heightIn(insets: WindowInsetsCompat): Float =
    insets.getInsets(WindowInsetsCompat.Type.ime()).bottom.toFloat()
}
