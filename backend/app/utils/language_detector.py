import re

class LanguageDetector:
    def __init__(self):
        self.languages = {
            'Python': ['def ', 'import ', 'print('],
            'JavaScript': ['function ', 'console.log(', 'let ', 'const '],
            'Java': ['public static void main', 'class ', 'System.out.println'],
        }

    def detect(self, code):
        language_scores = {language: 0 for language in self.languages}
        for language, keywords in self.languages.items():
            for keyword in keywords:
                language_scores[language] += len(re.findall(re.escape(keyword), code))
        detected_language = max(language_scores, key=language_scores.get)
        return detected_language

# Example usage:
if __name__ == '__main__':
    detector = LanguageDetector()
    sample_code = """
    def hello_world():
        print('Hello, World!')
    """
    print(detector.detect(sample_code))  # Should detect Python
