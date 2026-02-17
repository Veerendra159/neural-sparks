# Code Formatting Utilities

class CodeFormatter:
    @staticmethod
    def format_code(code: str) -> str:
        """
        Format the provided code string.
        """
        # Example formatting operation (this could be expanded)
        return code.strip().replace('    ', '  ').replace('\t', '  ')
    
    @staticmethod
    def add_line_numbers(code: str) -> str:
        """
        Add line numbers to the given code string.
        """
        lines = code.split('\n')
        return '\n'.join(f'{i + 1}: {line}' for i, line in enumerate(lines))
