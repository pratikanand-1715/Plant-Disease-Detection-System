import cv2
import numpy as np
import os
import glob

def isolate_leaf(image_path, output_path=None):
    """
    Reads an image, finds the largest leaf contour, 
    fills it to preserve disease spots, and masks the background.
    """
    img = cv2.imread(image_path)
    if img is None:
        print(f"Error loading image: {image_path}")
        return None

    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)

    # Keep the loose green/brown bounds just to find the general shape
    lower_bound = np.array([5, 20, 20])  
    upper_bound = np.array([100, 255, 255]) 
    basic_mask = cv2.inRange(hsv, lower_bound, upper_bound)

    # Find the boundaries (contours) of the objects detected by the basic mask
    contours, _ = cv2.findContours(basic_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    if not contours:
        return img # If it fails to find anything, return the original image safely

    # Assume the largest object in the frame is the leaf
    largest_contour = max(contours, key=cv2.contourArea)

    # Create a brand new, completely black mask
    solid_mask = np.zeros_like(basic_mask)

    # Draw the largest contour onto the black mask and fill it solid white (-1 or cv2.FILLED)
    cv2.drawContours(solid_mask, [largest_contour], -1, (255), thickness=cv2.FILLED)

    # Apply this new solid mask to the original image
    isolated_leaf = cv2.bitwise_and(img, img, mask=solid_mask)

    if output_path:
        cv2.imwrite(output_path, isolated_leaf)

    return isolated_leaf

def process_dataset(input_base_dir, output_base_dir):
    """
    Iterates through class subfolders in the raw directory, 
    processes the images, and maintains the folder structure in the output directory.
    """
    # Get a list of all items in the raw directory
    class_folders = os.listdir(input_base_dir)
    
    for class_folder in class_folders:
        input_class_path = os.path.join(input_base_dir, class_folder)
        
        # Skip if it is a hidden file (like .DS_Store) instead of a folder
        if not os.path.isdir(input_class_path):
            continue
            
        output_class_path = os.path.join(output_base_dir, class_folder)
        
        # Create the matching subfolder in the processed directory
        if not os.path.exists(output_class_path):
            os.makedirs(output_class_path)
            
        # Find all images in this specific class folder
        image_paths = glob.glob(os.path.join(input_class_path, '*.[pj][pn][g]'))
        print(f"Processing {len(image_paths)} images for class: {class_folder}")
        
        for path in image_paths:
            filename = os.path.basename(path)
            out_path = os.path.join(output_class_path, filename)
            
            # Apply the OpenCV mask and save it
            isolate_leaf(path, out_path)

# --- Execution ---
if __name__ == "__main__":
    print("Starting batch preprocessing...")
    
    raw_directory = 'ml_pipeline/dataset/raw'
    processed_directory = 'ml_pipeline/dataset/processed'
    
    # Run the loop over all folders
    process_dataset(raw_directory, processed_directory)
    
    print("All folders processed. Ready for TensorFlow.")