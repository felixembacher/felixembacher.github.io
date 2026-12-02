# based on https://distresssignal.org/busting-css-cache-with-jekyll-md5-hash
# https://gist.github.com/BryanSchuetz/2ee8c115096d7dd98f294362f6a667db
module Jekyll
  module CacheBust
    class CacheDigester
      require 'digest/md5'
      require 'pathname'

      attr_accessor :file_name, :directory, :root

      # root is the site source directory, so that the files are found no matter
      # which directory Jekyll is started from.
      def initialize(file_name:, directory: nil, root: nil)
        self.file_name = file_name
        self.directory = directory
        self.root = root || Dir.pwd
      end

      def digest!
        [file_name, '?', Digest::MD5.hexdigest(file_contents)].join
      end

      private

      def directory_files_content
        target_path = File.join(root, directory, '**', '*')
        Dir[target_path].map{|f| File.read(f) unless File.directory?(f) }.join
      end

      def file_content
        local_file_name = file_name.slice((file_name.index('assets/')..-1))
        File.read(File.join(root, local_file_name))
      end

      def file_contents
        is_directory? ? file_content : directory_files_content
      end

      def is_directory?
        directory.nil?
      end
    end

    def bust_file_cache(file_name)
      CacheDigester.new(file_name: file_name, directory: nil, root: site_source).digest!
    end

    def bust_css_cache(file_name)
      CacheDigester.new(file_name: file_name, directory: '_sass', root: site_source).digest!
    end

    private

    def site_source
      File.expand_path(@context.registers[:site].source)
    end
  end
end

Liquid::Template.register_filter(Jekyll::CacheBust)