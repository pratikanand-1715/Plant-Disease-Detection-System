import tensorflow as tf
import os

# Limit GPU memory growth
gpus = tf.config.list_physical_devices('GPU')
if gpus:
    try:
        for gpu in gpus:
            tf.config.experimental.set_memory_growth(gpu, True)
        print(f"GPU acceleration enabled. Found: {len(gpus)} GPU(s)")
    except RuntimeError as e:
        print(e)

# --- 1. Configuration ---
DATA_DIR = 'dataset/processed'
IMG_SIZE = (224, 224) # Required size for MobileNetV2
BATCH_SIZE = 16
EPOCHS = 15

print("Loading dataset from:", DATA_DIR)

# --- 2. Data Loading ---
# Split the data 80/20 for training and validation
train_dataset = tf.keras.utils.image_dataset_from_directory(
    DATA_DIR,
    validation_split=0.2,
    subset="training",
    seed=123,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE
)

val_dataset = tf.keras.utils.image_dataset_from_directory(
    DATA_DIR,
    validation_split=0.2,
    subset="validation",
    seed=123,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE
)

class_names = train_dataset.class_names
num_classes = len(class_names)
print(f"Found {num_classes} classes: {class_names}")

# Optimize dataset performance for the GPU
AUTOTUNE = tf.data.AUTOTUNE
train_dataset = train_dataset.shuffle(200).prefetch(buffer_size=AUTOTUNE)
val_dataset = val_dataset.prefetch(buffer_size=AUTOTUNE)

# --- 3. Data Augmentation ---
data_augmentation = tf.keras.Sequential([
  tf.keras.layers.RandomFlip('horizontal_and_vertical'),
  tf.keras.layers.RandomRotation(0.2),
  tf.keras.layers.RandomZoom(0.2),
])

# --- 4. The Model Architecture ---
# Load MobileNetV2 without the top layer
base_model = tf.keras.applications.MobileNetV2(
    input_shape=IMG_SIZE + (3,),
    include_top=False,
    weights='imagenet'
)

# Freeze the base model
base_model.trainable = False

# Construct the final model
inputs = tf.keras.Input(shape=IMG_SIZE + (3,))
x = data_augmentation(inputs)
# MobileNetV2 expects pixel values between -1 and 1
x = tf.keras.applications.mobilenet_v2.preprocess_input(x)
x = base_model(x, training=False)
x = tf.keras.layers.GlobalAveragePooling2D()(x)
x = tf.keras.layers.Dropout(0.2)(x) # Prevent overfitting
outputs = tf.keras.layers.Dense(num_classes, activation='softmax')(x)

model = tf.keras.Model(inputs, outputs)

# --- 5. Compilation and Training ---
model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.0001),
    loss=tf.keras.losses.SparseCategoricalCrossentropy(),
    metrics=['accuracy']
)

# Setup callbacks to save the best model and stop if it stops learning
callbacks = [
    tf.keras.callbacks.ModelCheckpoint(
        filepath='saved_models/plant_disease_model.keras',
        save_best_only=True,
        monitor='val_loss'
    ),
    tf.keras.callbacks.EarlyStopping(
        monitor='val_loss',
        patience=3,
        restore_best_weights=True
    )
]

# Ensure the output directory exists
if not os.path.exists('saved_models'):
    os.makedirs('saved_models')

print("Starting training...")
history = model.fit(
    train_dataset,
    validation_data=val_dataset,
    epochs=EPOCHS,
    callbacks=callbacks
)

print("Training complete. Best model saved to saved_models/plant_disease_model.keras")