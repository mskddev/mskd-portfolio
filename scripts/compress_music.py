import os
import subprocess
import tempfile
import sys

def compress_mp3(file_path):
    temp_fd, temp_path = tempfile.mkstemp(suffix='.mp3')
    os.close(temp_fd)
    
    orig_size = os.path.getsize(file_path)
    
    try:
        # ffmpeg command to compress to 128k CBR while preserving all metadata
        cmd = [
            'ffmpeg', '-y', '-i', file_path,
            '-map_metadata', '0',
            '-id3v2_version', '3',
            '-codec:a', 'libmp3lame',
            '-b:a', '128k',
            temp_path
        ]
        
        # Run ffmpeg silently
        result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        
        if result.returncode != 0:
            print(f"Error compressing {file_path}: {result.stderr}", file=sys.stderr)
            if os.path.exists(temp_path):
                os.remove(temp_path)
            return False
            
        new_size = os.path.getsize(temp_path)
        
        if new_size >= orig_size:
            # If the compressed file is somehow larger or same, don't replace
            os.remove(temp_path)
            print(f"Skipped {os.path.basename(file_path)} (already compressed)")
            return False
            
        # Replace original file with the compressed one
        os.replace(temp_path, file_path)
        reduction = (orig_size - new_size) / orig_size * 100
        print(f"Compressed {os.path.basename(file_path)}: {orig_size / (1024*1024):.2f}MB -> {new_size / (1024*1024):.2f}MB ({reduction:.1f}% reduction)")
        return True
    except Exception as e:
        print(f"Failed to compress {file_path}: {str(e)}", file=sys.stderr)
        if os.path.exists(temp_path):
            os.remove(temp_path)
        return False

def main():
    music_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'music')
    if not os.path.exists(music_dir):
        print(f"Music directory not found: {music_dir}")
        return
        
    mp3_files = []
    for root, dirs, files in os.walk(music_dir):
        for file in files:
            if file.lower().endswith('.mp3'):
                mp3_files.append(os.path.join(root, file))
                
    print(f"Found {len(mp3_files)} MP3 files. Starting compression...")
    
    compressed_count = 0
    for file_path in mp3_files:
        if compress_mp3(file_path):
            compressed_count += 1
            
    print(f"Finished! Compressed {compressed_count} files.")

if __name__ == '__main__':
    main()
