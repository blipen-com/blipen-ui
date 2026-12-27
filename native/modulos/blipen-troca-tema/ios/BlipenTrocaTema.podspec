Pod::Spec.new do |s|
  s.name           = 'BlipenTrocaTema'
  s.version        = '1.0.0'
  s.summary        = 'O círculo da troca de tema'
  s.author         = 'Blipen'
  s.homepage       = 'https://blipen.com'
  s.license        = { :type => 'MIT with Commons Clause', :text => 'See LICENSE at the repository root.' }
  s.platforms      = { :ios => '17.0' }
  s.source         = { :git => '' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.source_files = '**/*.swift'
end
