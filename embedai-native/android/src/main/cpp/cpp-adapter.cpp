#include <jni.h>
#include "EmbedaiOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::embedai::initialize(vm);
}
