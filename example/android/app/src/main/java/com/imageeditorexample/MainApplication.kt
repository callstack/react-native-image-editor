package com.imageeditorexample

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import java.io.File

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // add(MyReactNativePackage())
        },
    )
  }

  override fun onCreate() {
    super.onCreate()
    copyExifSamples()
    loadReactNative(this)
  }

  /**
   * Copies the EXIF orientation samples from the app assets to `filesDir/exif`, so the example can
   * crop them as `file://` images. The library only reads EXIF orientation from local files.
   */
  private fun copyExifSamples() {
    val target = File(filesDir, "exif").apply { mkdirs() }
    for (name in assets.list("exif").orEmpty()) {
      if (!name.endsWith(".jpg")) continue
      val file = File(target, name)
      if (file.exists()) continue
      assets.open("exif/$name").use { input ->
        file.outputStream().use { output -> input.copyTo(output) }
      }
    }
  }
}
