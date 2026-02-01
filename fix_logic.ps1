$files = Get-ChildItem -Filter *.html -Recurse

foreach ($file in $files) {
    echo "Processing $file"
    $content = Get-Content $file.FullName -Raw
    
    # Fix minPrice logic
    $content = $content.Replace("if (filters.minPrice !== undefined) {", "if (filters.minPrice !== undefined && filters.minPrice !== null && filters.minPrice !== '') {")
    
    # Fix maxPrice logic
    $content = $content.Replace("if (filters.maxPrice !== undefined) {", "if (filters.maxPrice !== undefined && filters.maxPrice !== null && filters.maxPrice !== '') {")
    
    Set-Content $file.FullName -Value $content
}
