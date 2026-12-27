Pod::Spec.new do |s|
  s.name           = 'ExemploLetra'
  s.version        = '1.0.0'
  s.summary        = 'O tamanho da letra no exemplo'
  s.author         = 'Blipen'
  s.homepage       = 'https://blipen.com'
  s.license        = { :type => 'MIT with Commons Clause', :text => 'See LICENSE at the repository root.' }
  s.platforms      = { :ios => '17.0' }
  s.source         = { :git => '' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.source_files = '**/*.swift'
end
