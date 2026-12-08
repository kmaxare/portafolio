source "https://rubygems.org"

# La misma versión de Jekyll y plugins que usa GitHub Pages:
# lo que veo en local es lo que se publica.
gem "github-pages", group: :jekyll_plugins

# Necesario en Ruby 3+ para que funcione `jekyll serve`.
gem "webrick"

# Solo en Windows: zona horaria y vigilancia de archivos.
platforms :windows do
  gem "tzinfo-data"
  gem "wdm", ">= 0.1.0"
end
